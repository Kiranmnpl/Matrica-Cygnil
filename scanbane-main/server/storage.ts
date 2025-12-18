import { db } from "@db";
import { users, scanResults, licenses, passwordResetTokens } from "@shared/schema";
import { eq, desc, and, count, gt } from "drizzle-orm";
import type { InsertUser, User, InsertScanResult, ScanResult } from "@shared/schema";
import { createId } from "@paralleldrive/cuid2";
import expressSession from "express-session";
import { pool } from "@db";
import PgSession from "connect-pg-simple";

// Create PostgreSQL session store
const PostgresStore = PgSession(expressSession);

export interface IStorage {
  // User operations
  createUser(user: InsertUser): Promise<User>;
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByPhoneNumber(phoneNumber: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  updateUserScans(userId: number): Promise<User | undefined>;
  updateUser(userId: number, updates: Partial<User>): Promise<User | undefined>;
  updateUserPassword(userId: number, hashedPassword: string): Promise<boolean>;
  getAllUsers(limit?: number, offset?: number): Promise<User[]>;
  getUserCount(): Promise<number>;
  getUserStats(): Promise<{
    totalUsers: number;
    activeUsers: number;
    premiumUsers: number;
    enterpriseUsers: number;
    freeUsers: number;
  }>;
  
  // Password reset operations
  storePasswordResetToken(userId: number, token: string, expiresAt: Date): Promise<boolean>;
  verifyPasswordResetToken(userId: number, token: string): Promise<boolean>;
  clearPasswordResetToken(userId: number): Promise<boolean>;
  
  // Scan operations
  createScanResult(scan: InsertScanResult): Promise<ScanResult>;
  getScanResults(userId: number, limit?: number): Promise<ScanResult[]>;
  getAllScanResults(limit?: number, offset?: number): Promise<ScanResult[]>;
  getScanResultsCount(): Promise<number>;
  getScanResultStats(): Promise<{ 
    result: string; 
    count: number 
  }[]>;
  getThreatTypeStats(): Promise<{ 
    threatType: string; 
    count: number 
  }[]>;
  
  // GDPR compliance operations
  deleteScanResults(userId: number): Promise<boolean>;
  deleteUser(userId: number): Promise<boolean>;
  
  // License operations
  generateLicenseKey(tier: string, maxActivations: number): Promise<string>;
  
  // Session store
  sessionStore: expressSession.Store;
}

export class DatabaseStorage implements IStorage {
  sessionStore: expressSession.Store;
  
  constructor() {
    this.sessionStore = new PostgresStore({ 
      pool, 
      createTableIfMissing: true,
      tableName: 'session'
    });
  }
  
  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }
  
  async getUser(id: number): Promise<User | undefined> {
    const result = await db.query.users.findFirst({
      where: eq(users.id, id)
    });
    return result;
  }
  
  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.query.users.findFirst({
      where: eq(users.username, username)
    });
    return result;
  }
  
  async getUserByPhoneNumber(phoneNumber: string): Promise<User | undefined> {
    if (!phoneNumber) return undefined;
    const result = await db.query.users.findFirst({
      where: eq(users.phoneNumber, phoneNumber)
    });
    return result;
  }
  
  async getUserByEmail(email: string): Promise<User | undefined> {
    if (!email) return undefined;
    const result = await db.query.users.findFirst({
      where: eq(users.email, email)
    });
    return result;
  }
  
  async updateUserScans(userId: number): Promise<User | undefined> {
    const user = await this.getUser(userId);
    if (!user) return undefined;
    
    const [updatedUser] = await db
      .update(users)
      .set({ scansUsed: user.scansUsed + 1 })
      .where(eq(users.id, userId))
      .returning();
    
    return updatedUser;
  }
  
  async createScanResult(scan: InsertScanResult): Promise<ScanResult> {
    const [newScan] = await db.insert(scanResults).values(scan).returning();
    return newScan;
  }
  
  async getScanResults(userId: number, limit = 10): Promise<ScanResult[]> {
    const results = await db.query.scanResults.findMany({
      where: eq(scanResults.userId, userId),
      orderBy: desc(scanResults.createdAt),
      limit
    });
    return results;
  }
  
  async generateLicenseKey(tier: string, maxActivations: number): Promise<string> {
    // Generate a unique license key
    const licenseKey = createId();
    
    // Calculate expiration date (1 year from now)
    const expiresAt = new Date();
    expiresAt.setFullYear(expiresAt.getFullYear() + 1);
    
    // Store the license key in the database
    await db.insert(licenses).values({
      licenseKey,
      tier,
      maxActivations,
      used: 0,
      isActive: true,
      createdAt: new Date(),
      expiresAt
    });
    
    return licenseKey;
  }
  
  async updateUser(userId: number, updates: Partial<User>): Promise<User | undefined> {
    try {
      const [updatedUser] = await db
        .update(users)
        .set(updates)
        .where(eq(users.id, userId))
        .returning();
      
      return updatedUser;
    } catch (error) {
      console.error("Error updating user:", error);
      return undefined;
    }
  }
  
  async getAllUsers(limit = 50, offset = 0): Promise<User[]> {
    const results = await db.query.users.findMany({
      orderBy: desc(users.createdAt),
      limit,
      offset
    });
    return results;
  }
  
  async getUserCount(): Promise<number> {
    const result = await db.select({ count: count() }).from(users);
    return result[0].count;
  }
  
  async getUserStats(): Promise<{
    totalUsers: number;
    activeUsers: number;
    premiumUsers: number;
    enterpriseUsers: number;
    freeUsers: number;
  }> {
    // Get total users
    const totalCount = await this.getUserCount();
    
    // Get active users
    const activeCount = await db
      .select({ count: count() })
      .from(users)
      .where(eq(users.isActive, true));
    
    // Get premium users
    const premiumCount = await db
      .select({ count: count() })
      .from(users)
      .where(eq(users.subscriptionTier, 'premium'));
    
    // Get enterprise users
    const enterpriseCount = await db
      .select({ count: count() })
      .from(users)
      .where(eq(users.subscriptionTier, 'enterprise'));
    
    // Get free users
    const freeCount = await db
      .select({ count: count() })
      .from(users)
      .where(eq(users.subscriptionTier, 'free'));
    
    return {
      totalUsers: totalCount,
      activeUsers: activeCount[0].count,
      premiumUsers: premiumCount[0].count,
      enterpriseUsers: enterpriseCount[0].count,
      freeUsers: freeCount[0].count,
    };
  }
  
  async getAllScanResults(limit = 50, offset = 0): Promise<ScanResult[]> {
    const results = await db.query.scanResults.findMany({
      orderBy: desc(scanResults.createdAt),
      limit,
      offset,
      with: {
        user: true
      }
    });
    return results;
  }
  
  async getScanResultsCount(): Promise<number> {
    const result = await db.select({ count: count() }).from(scanResults);
    return result[0].count;
  }
  
  async getScanResultStats(): Promise<{ result: string; count: number }[]> {
    // This requires a direct SQL query for aggregation
    const results = await db.execute(
      `SELECT result, COUNT(*) as count 
       FROM scan_results 
       GROUP BY result 
       ORDER BY count DESC`
    );
    
    return results.rows.map((row: any) => ({
      result: row.result,
      count: parseInt(row.count)
    }));
  }
  
  async getThreatTypeStats(): Promise<{ threatType: string; count: number }[]> {
    // This requires a direct SQL query for aggregation
    const results = await db.execute(
      `SELECT threat_type as "threatType", COUNT(*) as count 
       FROM scan_results 
       WHERE threat_type IS NOT NULL 
       GROUP BY threat_type 
       ORDER BY count DESC`
    );
    
    return results.rows.map((row: any) => ({
      threatType: row.threatType || 'Unknown',
      count: parseInt(row.count)
    }));
  }
  
  /**
   * Implements GDPR right to be forgotten by deleting a user's scan history
   * @param userId The ID of the user whose scan results should be deleted
   * @returns True if successful, false otherwise
   */
  async deleteScanResults(userId: number): Promise<boolean> {
    try {
      // Delete all scan results for this user
      await db.delete(scanResults).where(eq(scanResults.userId, userId));
      console.log(`Deleted scan results for user ${userId}`);
      return true;
    } catch (error) {
      console.error(`Failed to delete scan results for user ${userId}:`, error);
      return false;
    }
  }
  
  /**
   * Implements GDPR right to be forgotten by completely deleting a user account
   * @param userId The ID of the user to delete
   * @returns True if successful, false otherwise
   */
  async deleteUser(userId: number): Promise<boolean> {
    try {
      // First delete all related data
      await this.deleteScanResults(userId);
      
      // Then delete the user
      await db.delete(users).where(eq(users.id, userId));
      console.log(`Deleted user ${userId}`);
      return true;
    } catch (error) {
      console.error(`Failed to delete user ${userId}:`, error);
      return false;
    }
  }
  
  /**
   * Update a user's password
   * @param userId The user ID
   * @param hashedPassword The new hashed password
   * @returns True if successful, false otherwise
   */
  async updateUserPassword(userId: number, hashedPassword: string): Promise<boolean> {
    try {
      await db
        .update(users)
        .set({ password: hashedPassword })
        .where(eq(users.id, userId));
      
      return true;
    } catch (error) {
      console.error(`Error updating password for user ${userId}:`, error);
      return false;
    }
  }
  
  /**
   * Store a password reset token for a user
   * @param userId The user ID
   * @param token The reset token
   * @param expiresAt The expiration date of the token
   * @returns True if successful, false otherwise
   */
  async storePasswordResetToken(userId: number, token: string, expiresAt: Date): Promise<boolean> {
    try {
      // First, invalidate any existing tokens for this user
      await db
        .delete(passwordResetTokens)
        .where(eq(passwordResetTokens.userId, userId));
      
      // Then create a new token
      await db.insert(passwordResetTokens).values({
        userId,
        token,
        expiresAt,
      });
      
      return true;
    } catch (error) {
      console.error(`Error storing password reset token for user ${userId}:`, error);
      return false;
    }
  }
  
  /**
   * Verify if a password reset token is valid for a user
   * @param userId The user ID
   * @param token The token to verify
   * @returns True if the token is valid, false otherwise
   */
  async verifyPasswordResetToken(userId: number, token: string): Promise<boolean> {
    try {
      const now = new Date();
      
      const result = await db
        .select()
        .from(passwordResetTokens)
        .where(
          and(
            eq(passwordResetTokens.userId, userId),
            eq(passwordResetTokens.token, token),
            gt(passwordResetTokens.expiresAt, now)
          )
        )
        .limit(1);
      
      return result.length > 0;
    } catch (error) {
      console.error(`Error verifying password reset token for user ${userId}:`, error);
      return false;
    }
  }
  
  /**
   * Mark all password reset tokens for a user as used
   * @param userId The user ID
   * @returns True if successful, false otherwise
   */
  async clearPasswordResetToken(userId: number): Promise<boolean> {
    try {
      await db
        .delete(passwordResetTokens)
        .where(eq(passwordResetTokens.userId, userId));
      
      return true;
    } catch (error) {
      console.error(`Error clearing password reset tokens for user ${userId}:`, error);
      return false;
    }
  }
}

// Export a singleton instance
export const storage = new DatabaseStorage();