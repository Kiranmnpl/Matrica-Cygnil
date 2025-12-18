import { pgTable, text, serial, integer, boolean, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";
import { isPossiblePhoneNumber, parsePhoneNumber } from 'libphonenumber-js';

// User table
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").unique(),
  phoneNumber: text("phone_number").unique(),
  platform: text("platform").default("web").notNull(), // 'web', 'mobile', 'desktop'
  scansUsed: integer("scans_used").default(0).notNull(),
  scansLimit: integer("scans_limit").default(10).notNull(),
  subscriptionTier: text("subscription_tier").default("free").notNull(),
  subscriptionExpiresAt: timestamp("subscription_expires_at"),
  desktopLicenseKey: text("desktop_license_key"),
  isActive: boolean("is_active").default(true).notNull(),
  role: text("role").default("user").notNull(), // 'user', 'admin'
  createdAt: timestamp("created_at").defaultNow().notNull(),
  lastLogin: timestamp("last_login"),
});

// Scan results table
export const scanResults = pgTable("scan_results", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  scanType: text("scan_type").notNull(), // 'url', 'file', 'image'
  targetName: text("target_name").notNull(), // URL or file name
  result: text("result").notNull(), // 'safe', 'malicious', 'suspicious'
  threatType: text("threat_type"), // 'phishing', 'malware', 'steganography', etc.
  details: json("details"), // Additional scan details
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Define relations
export const usersRelations = relations(users, ({ many }) => ({
  scanResults: many(scanResults),
}));

export const scanResultsRelations = relations(scanResults, ({ one }) => ({
  user: one(users, { fields: [scanResults.userId], references: [users.id] }),
}));

// Licenses table for desktop applications
export const licenses = pgTable("licenses", {
  id: serial("id").primaryKey(),
  licenseKey: text("license_key").notNull().unique(),
  tier: text("tier").notNull(), // 'individual', 'small', 'enterprise'
  maxActivations: integer("max_activations").notNull(),
  used: integer("used").default(0).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  userId: integer("user_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  expiresAt: timestamp("expires_at").notNull(),
});

// Password reset tokens table
export const passwordResetTokens = pgTable("password_reset_tokens", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  token: text("token").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Define validation schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  phoneNumber: true,
  email: true,
  platform: true,
});

// Custom validator for international phone numbers
const phoneValidator = (value: string) => {
  if (!value) return false;
  try {
    // Check if it's a possible phone number in any country
    return isPossiblePhoneNumber(value);
  } catch (error) {
    return false;
  }
};

export const phoneLoginSchema = z.object({
  phoneNumber: z.string()
    .refine(phoneValidator, {
      message: "Invalid phone number. Please include country code (e.g., +1 for US, +91 for India)",
    }),
  countryCode: z.string().optional(),
});

export const otpVerificationSchema = z.object({
  phoneNumber: z.string()
    .refine(phoneValidator, {
      message: "Invalid phone number. Please include country code (e.g., +1 for US, +91 for India)",
    }),
  otp: z.string().length(6, "OTP must be 6 digits"),
});

export const insertScanResultSchema = createInsertSchema(scanResults).omit({ 
  id: true,
  createdAt: true 
});

export const urlScanSchema = z.object({
  url: z.string().url("Please enter a valid URL"),
});

export const passwordResetRequestSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export const passwordResetSchema = z.object({
  token: z.string().min(32, "Invalid reset token"),
  userId: z.number(),
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type ScanResult = typeof scanResults.$inferSelect;
export type InsertScanResult = z.infer<typeof insertScanResultSchema>;
export type UrlScanRequest = z.infer<typeof urlScanSchema>;
export type PhoneLogin = z.infer<typeof phoneLoginSchema>;
export type OtpVerification = z.infer<typeof otpVerificationSchema>;
export type PasswordResetRequest = z.infer<typeof passwordResetRequestSchema>;
export type PasswordReset = z.infer<typeof passwordResetSchema>;
