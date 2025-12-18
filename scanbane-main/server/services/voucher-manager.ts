/**
 * Voucher Manager Service for Cygnil
 * 
 * Implements a Kaspersky-style voucher system for desktop applications:
 * - Generate unique voucher codes for retail distribution
 * - Validate and redeem vouchers
 * - Associate activated vouchers with user accounts
 * - Track voucher status and usage
 */

import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';
import { log } from '../vite';
import { storage } from '../storage';

// Define voucher types
export enum VoucherType {
  STANDARD = 'standard',     // 1 year, standard features
  PREMIUM = 'premium',       // 1 year, premium features
  ENTERPRISE = 'enterprise', // 1 year, enterprise features
  FAMILY = 'family',         // 1 year, up to 5 devices
}

// Define voucher status
export enum VoucherStatus {
  ACTIVE = 'active',         // Available for activation
  REDEEMED = 'redeemed',     // Already activated by a user
  EXPIRED = 'expired',       // Past expiration date
  REVOKED = 'revoked',       // Administratively disabled
}

// Voucher interface
export interface Voucher {
  id: string;                // UUID for the voucher
  code: string;              // Activation code (user visible)
  type: VoucherType;         // Type of license
  status: VoucherStatus;     // Current status
  licenseKey?: string;       // Generated license key after redemption
  userId?: number;           // User ID who redeemed the voucher
  createdAt: Date;           // When the voucher was created
  expiresAt: Date;           // When the voucher expires
  redeemedAt?: Date;         // When the voucher was redeemed
  devices?: number;          // Number of devices allowed (for family)
  devicesUsed?: number;      // Number of devices currently using license
  retailerId?: string;       // ID of retailer who sold the voucher
  batchId?: string;          // Batch identification for bulk creation
  metadata?: Record<string, any>; // Additional information
}

// In-memory store of vouchers
// In production, these would be stored in the database
const vouchers = new Map<string, Voucher>();

/**
 * Generate a secure, unique voucher code
 * Format: XXXX-XXXX-XXXX-XXXX where X is uppercase letter or number
 */
function generateVoucherCode(): string {
  // Generate 4 groups of 4 characters
  const groups = [];
  for (let i = 0; i < 4; i++) {
    const group = crypto.randomBytes(4)
      .toString('base64')
      .replace(/[+/=]/g, '')  // Remove non-alphanumeric
      .substring(0, 4)
      .toUpperCase();
    groups.push(group);
  }
  return groups.join('-');
}

/**
 * Generate a license key for activated vouchers
 */
function generateLicenseKey(): string {
  // Format: SCBN-XXXXX-XXXXX-XXXXX-XXXXX
  const chunks = ['SCBN'];
  for (let i = 0; i < 4; i++) {
    chunks.push(crypto.randomBytes(5).toString('hex').toUpperCase().substring(0, 5));
  }
  return chunks.join('-');
}

/**
 * Voucher Manager Class
 */
export class VoucherManager {
  /**
   * Generate a new voucher
   */
  generateVoucher(
    type: VoucherType = VoucherType.STANDARD,
    expiresInDays: number = 365,
    retailerId?: string,
    batchId?: string
  ): Voucher {
    const voucherId = uuidv4();
    const voucherCode = generateVoucherCode();
    const now = new Date();
    const expiresAt = new Date();
    expiresAt.setDate(now.getDate() + expiresInDays);

    const voucher: Voucher = {
      id: voucherId,
      code: voucherCode,
      type,
      status: VoucherStatus.ACTIVE,
      createdAt: now,
      expiresAt,
      devices: type === VoucherType.FAMILY ? 5 : 1,
      devicesUsed: 0,
      retailerId,
      batchId,
      metadata: {
        generatedBy: 'Cygnil System',
        platform: 'Desktop'
      }
    };

    vouchers.set(voucherId, voucher);

    log(`Generated new voucher: ${voucherCode} (${type})`, 'voucher-manager');
    return voucher;
  }

  /**
   * Generate a batch of vouchers
   */
  generateVoucherBatch(
    count: number,
    type: VoucherType = VoucherType.STANDARD,
    expiresInDays: number = 365,
    retailerId?: string
  ): Voucher[] {
    const batchId = uuidv4();
    const batchVouchers: Voucher[] = [];

    for (let i = 0; i < count; i++) {
      const voucher = this.generateVoucher(type, expiresInDays, retailerId, batchId);
      batchVouchers.push(voucher);
    }

    log(`Generated voucher batch: ${batchId} with ${count} vouchers`, 'voucher-manager');
    return batchVouchers;
  }

  /**
   * Get a voucher by its ID
   */
  getVoucherById(id: string): Voucher | undefined {
    return vouchers.get(id);
  }

  /**
   * Get a voucher by its code
   */
  getVoucherByCode(code: string): Voucher | undefined {
    const normalizedCode = code.trim().toUpperCase();
    for (const voucher of vouchers.values()) {
      if (voucher.code === normalizedCode) {
        return voucher;
      }
    }
    return undefined;
  }

  /**
   * Validate a voucher code without redeeming it
   */
  validateVoucher(code: string): {
    valid: boolean;
    voucher?: Voucher;
    message: string;
  } {
    const normalizedCode = code.trim().toUpperCase();
    const voucher = this.getVoucherByCode(normalizedCode);

    if (!voucher) {
      return {
        valid: false,
        message: 'Invalid voucher code: not found'
      };
    }

    if (voucher.status === VoucherStatus.REDEEMED) {
      return {
        valid: false,
        voucher,
        message: 'Voucher has already been redeemed'
      };
    }

    if (voucher.status === VoucherStatus.EXPIRED || voucher.expiresAt < new Date()) {
      // Auto-update status if it's expired but not marked as such
      if (voucher.status !== VoucherStatus.EXPIRED) {
        voucher.status = VoucherStatus.EXPIRED;
        vouchers.set(voucher.id, voucher);
      }

      return {
        valid: false,
        voucher,
        message: 'Voucher has expired'
      };
    }

    if (voucher.status === VoucherStatus.REVOKED) {
      return {
        valid: false,
        voucher,
        message: 'Voucher has been revoked'
      };
    }

    return {
      valid: true,
      voucher,
      message: 'Voucher is valid'
    };
  }

  /**
   * Redeem a voucher and activate it for a user
   */
  async redeemVoucher(
    code: string,
    userId: number,
    deviceInfo?: { name: string; os: string; }
  ): Promise<{
    success: boolean;
    licenseKey?: string;
    message: string;
    voucher?: Voucher;
  }> {
    const validation = this.validateVoucher(code);

    if (!validation.valid || !validation.voucher) {
      return {
        success: false,
        message: validation.message
      };
    }

    const voucher = validation.voucher;

    // Get user from database
    const user = await storage.getUser(userId);
    if (!user) {
      return {
        success: false,
        message: 'User not found',
        voucher
      };
    }

    // Generate license key
    const licenseKey = generateLicenseKey();

    // Update voucher
    voucher.status = VoucherStatus.REDEEMED;
    voucher.userId = userId;
    voucher.licenseKey = licenseKey;
    voucher.redeemedAt = new Date();
    voucher.devicesUsed = 1;

    if (deviceInfo) {
      voucher.metadata = {
        ...voucher.metadata,
        devices: [{
          name: deviceInfo.name,
          os: deviceInfo.os,
          activatedAt: new Date()
        }]
      };
    }

    // Save updated voucher
    vouchers.set(voucher.id, voucher);

    // Update user's subscription tier based on voucher type
    let subscriptionTier = 'free';
    switch (voucher.type) {
      case VoucherType.PREMIUM:
        subscriptionTier = 'premium';
        break;
      case VoucherType.ENTERPRISE:
        subscriptionTier = 'enterprise';
        break;
      case VoucherType.FAMILY:
        subscriptionTier = 'family';
        break;
      default:
        subscriptionTier = 'standard';
    }

    // Update user subscription in database
    await storage.updateUser(userId, {
      subscriptionTier,
      subscriptionExpiresAt: voucher.expiresAt,
      desktopLicenseKey: licenseKey
    });

    log(`Voucher redeemed: ${code} by user ${userId}`, 'voucher-manager');

    return {
      success: true,
      licenseKey,
      message: `Voucher successfully redeemed. Your ${subscriptionTier} subscription is active.`,
      voucher
    };
  }

  /**
   * Add device to a family voucher
   */
  async addDeviceToFamilyVoucher(
    licenseKey: string,
    userId: number,
    deviceInfo: { name: string; os: string; }
  ): Promise<{
    success: boolean;
    message: string;
    voucher?: Voucher;
  }> {
    // Find voucher by license key
    let targetVoucher: Voucher | undefined;
    for (const voucher of vouchers.values()) {
      if (voucher.licenseKey === licenseKey) {
        targetVoucher = voucher;
        break;
      }
    }

    if (!targetVoucher) {
      return {
        success: false,
        message: 'License key not found'
      };
    }

    // Check if this is a family voucher
    if (targetVoucher.type !== VoucherType.FAMILY) {
      return {
        success: false,
        message: 'This license does not support multiple devices',
        voucher: targetVoucher
      };
    }

    // Check if the voucher belongs to this user
    if (targetVoucher.userId !== userId) {
      return {
        success: false,
        message: 'This license key belongs to another user',
        voucher: targetVoucher
      };
    }

    // Check if the device limit has been reached
    if ((targetVoucher.devicesUsed || 0) >= (targetVoucher.devices || 5)) {
      return {
        success: false,
        message: 'Maximum device limit reached for this license',
        voucher: targetVoucher
      };
    }

    // Add device to the voucher
    const devices = targetVoucher.metadata?.devices || [];
    devices.push({
      name: deviceInfo.name,
      os: deviceInfo.os,
      activatedAt: new Date()
    });

    targetVoucher.metadata = {
      ...targetVoucher.metadata,
      devices
    };

    targetVoucher.devicesUsed = (targetVoucher.devicesUsed || 0) + 1;

    // Save updated voucher
    vouchers.set(targetVoucher.id, targetVoucher);

    log(`Added device to family voucher: ${deviceInfo.name} (${deviceInfo.os})`, 'voucher-manager');

    return {
      success: true,
      message: `Device added successfully. ${targetVoucher.devices! - targetVoucher.devicesUsed!} device(s) remaining.`,
      voucher: targetVoucher
    };
  }

  /**
   * Revoke a voucher
   */
  revokeVoucher(id: string, reason?: string): boolean {
    const voucher = this.getVoucherById(id);

    if (!voucher) {
      return false;
    }

    voucher.status = VoucherStatus.REVOKED;
    voucher.metadata = {
      ...voucher.metadata,
      revokedAt: new Date(),
      revocationReason: reason || 'Administrative action'
    };

    vouchers.set(id, voucher);

    log(`Voucher revoked: ${voucher.code} - ${reason || 'Administrative action'}`, 'voucher-manager');

    return true;
  }

  /**
   * Get all vouchers for a user
   */
  getUserVouchers(userId: number): Voucher[] {
    const userVouchers: Voucher[] = [];

    for (const voucher of vouchers.values()) {
      if (voucher.userId === userId) {
        userVouchers.push(voucher);
      }
    }

    return userVouchers;
  }

  /**
   * Get all vouchers in a batch
   */
  getVouchersByBatch(batchId: string): Voucher[] {
    const batchVouchers: Voucher[] = [];

    for (const voucher of vouchers.values()) {
      if (voucher.batchId === batchId) {
        batchVouchers.push(voucher);
      }
    }

    return batchVouchers;
  }

  /**
   * Get voucher batch summary
   */
  getVoucherBatchSummary(batchId: string): {
    batchId: string;
    total: number;
    active: number;
    redeemed: number;
    expired: number;
    revoked: number;
  } {
    const batchVouchers = this.getVouchersByBatch(batchId);

    if (batchVouchers.length === 0) {
      return {
        batchId,
        total: 0,
        active: 0,
        redeemed: 0,
        expired: 0,
        revoked: 0
      };
    }

    const summary = {
      batchId,
      total: batchVouchers.length,
      active: 0,
      redeemed: 0,
      expired: 0,
      revoked: 0
    };

    for (const voucher of batchVouchers) {
      switch (voucher.status) {
        case VoucherStatus.ACTIVE:
          summary.active++;
          break;
        case VoucherStatus.REDEEMED:
          summary.redeemed++;
          break;
        case VoucherStatus.EXPIRED:
          summary.expired++;
          break;
        case VoucherStatus.REVOKED:
          summary.revoked++;
          break;
      }
    }

    return summary;
  }

  /**
   * Export vouchers for retail distribution
   */
  exportVoucherBatch(batchId: string): {
    batchId: string;
    created: Date;
    vouchers: { code: string; type: string; }[];
  } {
    const batchVouchers = this.getVouchersByBatch(batchId);

    if (batchVouchers.length === 0) {
      return {
        batchId,
        created: new Date(),
        vouchers: []
      };
    }

    return {
      batchId,
      created: batchVouchers[0].createdAt,
      vouchers: batchVouchers.map(v => ({
        code: v.code,
        type: v.type
      }))
    };
  }

  /**
   * Verify a license key is valid
   */
  async verifyLicenseKey(licenseKey: string, deviceInfo?: { name: string; os: string; }): Promise<{
    valid: boolean;
    message: string;
    type?: string;
    expiresAt?: Date;
    status?: string;
  }> {
    // Find voucher by license key
    let targetVoucher: Voucher | undefined;
    for (const voucher of vouchers.values()) {
      if (voucher.licenseKey === licenseKey) {
        targetVoucher = voucher;
        break;
      }
    }

    if (!targetVoucher) {
      return {
        valid: false,
        message: 'Invalid license key'
      };
    }

    // Check if license is expired
    if (targetVoucher.expiresAt < new Date()) {
      return {
        valid: false,
        message: 'License has expired',
        type: targetVoucher.type,
        expiresAt: targetVoucher.expiresAt,
        status: 'expired'
      };
    }

    // Check if license is revoked
    if (targetVoucher.status === VoucherStatus.REVOKED) {
      return {
        valid: false,
        message: 'License has been revoked',
        type: targetVoucher.type,
        expiresAt: targetVoucher.expiresAt,
        status: 'revoked'
      };
    }

    // For family licenses, verify the device is registered
    if (targetVoucher.type === VoucherType.FAMILY && deviceInfo) {
      const devices = targetVoucher.metadata?.devices || [];
      const deviceExists = devices.some((d: { name: string; os: string; }) =>
        d.name === deviceInfo.name && d.os === deviceInfo.os
      );

      if (!deviceExists) {
        return {
          valid: false,
          message: 'This device is not registered to this family license',
          type: targetVoucher.type,
          expiresAt: targetVoucher.expiresAt,
          status: 'unregistered_device'
        };
      }
    }

    return {
      valid: true,
      message: 'License is valid',
      type: targetVoucher.type,
      expiresAt: targetVoucher.expiresAt,
      status: 'active'
    };
  }
}

// Export singleton instance
export const voucherManager = new VoucherManager();