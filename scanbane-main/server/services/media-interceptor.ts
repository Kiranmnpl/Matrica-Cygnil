/**
 * Universal Media Interceptor Service
 * 
 * This service intercepts all media types (images, videos, audio) across platforms
 * and ensures they are sandboxed until verified as secure.
 * 
 * Key features:
 * - Platform-independent interception (mobile, desktop, web)
 * - Sandboxed media processing
 * - Multi-stage security verification
 * - Safe download management
 */

import fs from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { gdprLogger } from './gdpr-logger';
import { mediaSecurityService } from '../services';
import { enhancedStegDetectionService } from './enhanced-steg-detection';

export type Platform = 'ios' | 'android' | 'windows' | 'macos' | 'web' | 'unknown';

export type MediaType = 'image' | 'video' | 'audio' | 'document' | 'unknown';

export type SourceApp =
  'whatsapp' |
  'telegram' |
  'instagram' |
  'snapchat' |
  'facebook' |
  'twitter' |
  'messenger' |
  'line' |
  'wechat' |
  'viber' |
  'signal' |
  'browser' |
  'email' |
  'unknown';

export type InterceptionStatus =
  'intercepted' |
  'scanning' |
  'verified_safe' |
  'verified_malicious' |
  'quarantined' |
  'released' |
  'deleted' |
  'error';

interface MediaInterception {
  id: string;
  userId: number;
  mediaType: MediaType;
  fileName: string;
  fileSize: number;
  mimeType: string;
  sourceApp: SourceApp;
  platform: Platform;
  originalPath?: string;
  sandboxPath: string;
  status: InterceptionStatus;
  interceptedAt: Date;
  verifiedAt?: Date;
  releasedAt?: Date;
  deletedAt?: Date;
  scanResults?: any;
  isMalicious: boolean;
  threatType?: string;
}

/**
 * MediaInterceptor class provides functionality for intercepting, scanning,
 * and safely delivering media files across different platforms.
 */
export class MediaInterceptor {
  private platform: Platform;
  private sandboxDir: string;
  private interceptions: Map<string, MediaInterception> = new Map();

  constructor(platform: Platform = 'unknown') {
    this.platform = platform;
    this.sandboxDir = path.join(process.cwd(), 'sandbox');
    this.initializeSandbox().catch(err => {
      gdprLogger.error(
        `Failed to initialize sandbox: ${err.message}`,
        'mediaInterceptor'
      );
    });

    // Cleanup old interceptions periodically
    setInterval(() => {
      this.cleanupOldInterceptions().catch(err => {
        gdprLogger.error(
          `Cleanup error: ${err.message}`,
          'mediaInterceptor'
        );
      });
    }, 24 * 60 * 60 * 1000); // Daily cleanup
  }

  /**
   * Initialize the sandbox directory for safe file handling
   */
  private async initializeSandbox() {
    try {
      await fs.mkdir(this.sandboxDir, { recursive: true });

      // Create subdirectories for different statuses
      await fs.mkdir(path.join(this.sandboxDir, 'quarantine'), { recursive: true });
      await fs.mkdir(path.join(this.sandboxDir, 'verified'), { recursive: true });
      await fs.mkdir(path.join(this.sandboxDir, 'temp'), { recursive: true });

      gdprLogger.info(
        'Media interceptor sandbox initialized',
        'mediaInterceptor'
      );
    } catch (error) {
      gdprLogger.error(
        `Sandbox initialization error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'mediaInterceptor'
      );
      throw error;
    }
  }

  /**
   * Determine media type from MIME type or file extension
   */
  private detectMediaType(mimeType: string, fileName: string): MediaType {
    // Check by MIME type first
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.startsWith('video/')) return 'video';
    if (mimeType.startsWith('audio/')) return 'audio';
    if (mimeType.startsWith('application/') || mimeType.startsWith('text/')) return 'document';

    // Check by file extension if MIME type is not conclusive
    const extension = path.extname(fileName).toLowerCase();

    // Image extensions
    if (['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp', '.tiff', '.heic'].includes(extension)) {
      return 'image';
    }

    // Video extensions
    if (['.mp4', '.mov', '.avi', '.mkv', '.webm', '.m4v', '.wmv', '.flv', '.3gp'].includes(extension)) {
      return 'video';
    }

    // Audio extensions
    if (['.mp3', '.wav', '.ogg', '.m4a', '.flac', '.aac', '.wma', '.opus'].includes(extension)) {
      return 'audio';
    }

    // Document extensions
    if (['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx', '.txt', '.rtf', '.csv'].includes(extension)) {
      return 'document';
    }

    return 'unknown';
  }

  /**
   * Mask email address for privacy-compliant logging
   */
  private maskEmail(email: string): string {
    const [localPart, domain] = email.split('@');
    if (!domain) return '***@***';

    const maskedLocal = localPart.length > 2
      ? localPart[0] + '***' + localPart[localPart.length - 1]
      : '***';

    return `${maskedLocal}@${domain}`;
  }

  /**
   * Generate a unique file path in the sandbox
   */
  private generateSandboxPath(fileName: string): string {
    const uniqueId = uuidv4();
    const extension = path.extname(fileName);
    const sanitizedName = path.basename(fileName, extension)
      .replace(/[^a-z0-9]/gi, '_') // Replace any non-alphanumeric chars with underscore
      .slice(0, 50); // Limit name length

    return path.join(this.sandboxDir, 'temp', `${sanitizedName}_${uniqueId}${extension}`);
  }

  /**
   * Get interception setup instructions for a specific platform
   */
  public getSetupInstructions(): string {
    // Base instructions
    let instructions = `
      Cygnil Media Interception Setup
      
      To secure all incoming media from messaging apps:
      
      1. Install the Cygnil app on your device
      2. Enable 'Media Protection' in app settings
      3. Grant necessary permissions when prompted
      4. All incoming media from messaging apps will be automatically intercepted and scanned
    `;

    // Platform-specific instructions
    switch (this.platform) {
      case 'ios':
        instructions += `
          iOS-specific steps:
          • Grant 'Notification' permissions to receive scan alerts
          • If using iOS 14+, you may need to manually enable each app for protection
          • Images saved to Photos will be scanned before being accessible
        `;
        break;

      case 'android':
        instructions += `
          Android-specific steps:
          • Allow Cygnil to run in the background
          • Configure Download Manager access under 'Advanced Settings'
          • Grant 'Storage' permission for intercepting saved media
          • For apps that store media in private folders, enable 'Special Access'
        `;
        break;

      case 'windows':
        instructions += `
          Windows-specific steps:
          • Run Cygnil as an administrator for full protection
          • Enable 'Browser Integration' for Chrome/Firefox/Edge
          • Configure Download folder monitoring
          • Allow Firewall exceptions when prompted
        `;
        break;

      case 'macos':
        instructions += `
          macOS-specific steps:
          • Grant 'Full Disk Access' in System Preferences > Security & Privacy
          • Allow Cygnil to access Downloads folder
          • Install browser extensions for full web protection
        `;
        break;

      case 'web':
        instructions += `
          Web application steps:
          • Use our secure file upload mechanism instead of direct downloads
          • Install browser extension for comprehensive protection
          • Configure download settings to always check with Cygnil first
        `;
        break;
    }

    return instructions.replace(/^ +/gm, '').trim(); // Remove excessive indentation
  }

  /**
   * Intercept a media file
   * @param fileData File buffer or stream
   * @param fileName Original file name
   * @param mimeType MIME type of the file
   * @param userId User ID for tracking
   * @param sourceApp Source application of the media
   * @returns Media interception record
   */
  public async interceptMedia(
    fileData: Buffer,
    fileName: string,
    mimeType: string,
    userId: number,
    sourceApp: SourceApp = 'unknown'
  ): Promise<MediaInterception> {
    try {
      const mediaType = this.detectMediaType(mimeType, fileName);
      const sandboxPath = this.generateSandboxPath(fileName);

      // Write file to sandbox
      await fs.writeFile(sandboxPath, fileData);

      // Create interception record
      const interception: MediaInterception = {
        id: uuidv4(),
        userId,
        mediaType,
        fileName,
        fileSize: fileData.length,
        mimeType,
        sourceApp,
        platform: this.platform,
        sandboxPath,
        status: 'intercepted',
        interceptedAt: new Date(),
        isMalicious: false
      };

      // Store the interception record
      this.interceptions.set(interception.id, interception);

      // Log the interception
      gdprLogger.info(
        `Media intercepted: ${fileName} (${mediaType})`,
        'mediaInterceptor',
        userId,
        {
          mediaType,
          fileSize: fileData.length,
          sourceApp,
          platform: this.platform
        }
      );

      return interception;
    } catch (error) {
      gdprLogger.error(
        `Media interception error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'mediaInterceptor',
        userId
      );
      throw error;
    }
  }

  /**
   * Scan an intercepted media file for threats
   * @param interceptionId ID of the interception record
   * @returns Updated interception record
   */
  public async scanMedia(interceptionId: string): Promise<MediaInterception> {
    const interception = this.interceptions.get(interceptionId);

    if (!interception) {
      throw new Error(`Interception not found: ${interceptionId}`);
    }

    try {
      // Update status to scanning
      interception.status = 'scanning';
      this.interceptions.set(interceptionId, interception);

      gdprLogger.info(
        `Scanning media: ${interception.fileName}`,
        'mediaInterceptor',
        interception.userId
      );

      // Read file from sandbox
      const fileData = await fs.readFile(interception.sandboxPath);

      // Use the unified mediaSecurityService to analyze all media types
      const scanResults = await mediaSecurityService.analyzeMedia(fileData, interception.fileName, interception.mimeType);

      // Perform enhanced steganography detection for specific media types
      if (['image', 'video', 'audio'].includes(interception.mediaType)) {
        const stegResults = await enhancedStegDetectionService.detectSteganography(
          fileData,
          interception.fileName
        );

        // Add enhanced steganography results to the main scan results
        if (scanResults.scanResults) {
          // Use type assertion to add the property
          (scanResults.scanResults as Record<string, any>).enhancedSteganography = stegResults;
        } else {
          // If scanResults.scanResults doesn't exist, create it
          scanResults.scanResults = {
            securityAnalysis: {},
            enhancedSteganography: stegResults
          } as any;
        }
      }

      // Update interception record with scan results
      interception.scanResults = scanResults;
      interception.verifiedAt = new Date();

      // Determine if the media is malicious
      // Convert the results to our standard format
      interception.isMalicious = scanResults.isSuspicious || false;
      interception.threatType = scanResults.threatType || undefined;

      // Move to appropriate sandbox subdirectory based on scan result
      if (interception.isMalicious) {
        // Move to quarantine
        const quarantinePath = path.join(
          this.sandboxDir,
          'quarantine',
          path.basename(interception.sandboxPath)
        );

        await fs.rename(interception.sandboxPath, quarantinePath);
        interception.sandboxPath = quarantinePath;
        interception.status = 'verified_malicious';

        gdprLogger.warn(
          `Malicious media detected: ${interception.fileName}`,
          'mediaInterceptor',
          interception.userId,
          {
            threatType: interception.threatType,
            mediaType: interception.mediaType,
            fileSize: interception.fileSize
          }
        );
      } else {
        // Move to verified
        const verifiedPath = path.join(
          this.sandboxDir,
          'verified',
          path.basename(interception.sandboxPath)
        );

        await fs.rename(interception.sandboxPath, verifiedPath);
        interception.sandboxPath = verifiedPath;
        interception.status = 'verified_safe';

        gdprLogger.info(
          `Media verified safe: ${interception.fileName}`,
          'mediaInterceptor',
          interception.userId
        );
      }

      // Update the interception record
      this.interceptions.set(interceptionId, interception);

      return interception;
    } catch (error) {
      // Update status to error
      interception.status = 'error';
      this.interceptions.set(interceptionId, interception);

      gdprLogger.error(
        `Media scanning error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'mediaInterceptor',
        interception.userId,
        { fileName: interception.fileName }
      );

      throw error;
    }
  }

  /**
   * Release a verified safe media file to the user's device
   * @param interceptionId ID of the interception record
   * @param destinationPath Path to save the file (optional)
   * @returns Updated interception record
   */
  public async releaseMedia(
    interceptionId: string,
    destinationPath?: string
  ): Promise<MediaInterception> {
    const interception = this.interceptions.get(interceptionId);

    if (!interception) {
      throw new Error(`Interception not found: ${interceptionId}`);
    }

    if (interception.status !== 'verified_safe') {
      throw new Error(`Cannot release media that is not verified as safe: ${interceptionId}`);
    }

    try {
      // Determine destination path
      const finalDestination = destinationPath || this.getDefaultDestination(interception);

      // Copy file to destination (don't move, keep a copy in the sandbox)
      const fileData = await fs.readFile(interception.sandboxPath);

      // Ensure destination directory exists
      await fs.mkdir(path.dirname(finalDestination), { recursive: true });

      // Write to destination
      await fs.writeFile(finalDestination, fileData);

      // Update interception record
      interception.status = 'released';
      interception.releasedAt = new Date();
      this.interceptions.set(interceptionId, interception);

      gdprLogger.info(
        `Media released to user: ${interception.fileName}`,
        'mediaInterceptor',
        interception.userId,
        { destination: finalDestination }
      );

      return interception;
    } catch (error) {
      gdprLogger.error(
        `Media release error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'mediaInterceptor',
        interception.userId
      );

      throw error;
    }
  }

  /**
   * Delete a media file from the sandbox
   * @param interceptionId ID of the interception record
   * @returns Updated interception record
   */
  public async deleteMedia(interceptionId: string): Promise<MediaInterception> {
    const interception = this.interceptions.get(interceptionId);

    if (!interception) {
      throw new Error(`Interception not found: ${interceptionId}`);
    }

    try {
      // Delete file from sandbox
      await fs.unlink(interception.sandboxPath);

      // Update interception record
      interception.status = 'deleted';
      interception.deletedAt = new Date();
      this.interceptions.set(interceptionId, interception);

      gdprLogger.info(
        `Media deleted: ${interception.fileName}`,
        'mediaInterceptor',
        interception.userId
      );

      return interception;
    } catch (error) {
      gdprLogger.error(
        `Media deletion error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'mediaInterceptor',
        interception.userId
      );

      throw error;
    }
  }

  /**
   * Quarantine a malicious media file
   * @param interceptionId ID of the interception record
   * @returns Updated interception record
   */
  public async quarantineMedia(interceptionId: string): Promise<MediaInterception> {
    const interception = this.interceptions.get(interceptionId);

    if (!interception) {
      throw new Error(`Interception not found: ${interceptionId}`);
    }

    try {
      // Only if not already in quarantine
      if (interception.status !== 'quarantined' && interception.status !== 'verified_malicious') {
        // Move to quarantine directory
        const quarantinePath = path.join(
          this.sandboxDir,
          'quarantine',
          path.basename(interception.sandboxPath)
        );

        await fs.rename(interception.sandboxPath, quarantinePath);

        // Update interception record
        interception.sandboxPath = quarantinePath;
        interception.status = 'quarantined';
        this.interceptions.set(interceptionId, interception);

        gdprLogger.warn(
          `Media quarantined: ${interception.fileName}`,
          'mediaInterceptor',
          interception.userId
        );
      }

      return interception;
    } catch (error) {
      gdprLogger.error(
        `Media quarantine error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'mediaInterceptor',
        interception.userId
      );

      throw error;
    }
  }

  /**
   * Get an interception record by ID
   * @param interceptionId ID of the interception record
   * @returns Interception record
   */
  public getInterception(interceptionId: string): MediaInterception | undefined {
    return this.interceptions.get(interceptionId);
  }

  /**
   * Get all interception records for a user
   * @param userId User ID
   * @returns Array of interception records
   */
  public getUserInterceptions(userId: number): MediaInterception[] {
    const userInterceptions: MediaInterception[] = [];

    for (const interception of this.interceptions.values()) {
      if (interception.userId === userId) {
        userInterceptions.push(interception);
      }
    }

    return userInterceptions;
  }

  /**
   * Intercept media from an email attachment
   * This is a specialized method for handling email attachments
   * 
   * @param fileData The attachment data
   * @param fileName Original file name
   * @param mimeType MIME type of the file
   * @param userId User ID for tracking
   * @param emailInfo Additional email-specific information
   * @returns Media interception record
   */
  public async interceptEmailAttachment(
    fileData: Buffer,
    fileName: string,
    mimeType: string,
    userId: number,
    emailInfo: {
      sender: string;
      subject: string;
      emailClient: string;
    }
  ): Promise<MediaInterception> {
    try {
      // Log the interception attempt with GDPR-compliant logging
      gdprLogger.info(
        `Intercepting email attachment: ${fileName} (MIME: ${mimeType})`,
        'mediaInterceptor',
        userId,
        {
          action: 'intercept_email_attachment',
          mediaType: this.detectMediaType(mimeType, fileName),
          fileSize: fileData.length,
          maskedEmail: this.maskEmail(emailInfo.sender),
          emailClient: emailInfo.emailClient
        }
      );

      // Use the main interception method but specify the source as the email client
      const interception = await this.interceptMedia(
        fileData,
        fileName,
        mimeType,
        userId,
        emailInfo.emailClient as SourceApp
      );

      // Add email-specific information to the interception record
      (interception as any).emailInfo = {
        sender: emailInfo.sender,
        subject: emailInfo.subject,
        emailClient: emailInfo.emailClient
      };

      return interception;
    } catch (error) {
      gdprLogger.error(
        `Failed to intercept email attachment: ${error instanceof Error ? error.message : String(error)}`,
        'mediaInterceptor',
        userId,
        {
          action: 'intercept_email_attachment_error',
          maskedEmail: this.maskEmail(emailInfo.sender)
        }
      );
      throw error;
    }
  }

  /**
   * Process a media file through the complete interception pipeline
   * This is a convenience method that handles interception, scanning, and appropriate action
   * @param fileData File buffer or stream
   * @param fileName Original file name
   * @param mimeType MIME type of the file
   * @param userId User ID for tracking
   * @param sourceApp Source application of the media
   * @param autoRelease Whether to automatically release safe media
   * @param destinationPath Optional destination path for released media
   * @returns Processed interception record
   */
  public async processMedia(
    fileData: Buffer,
    fileName: string,
    mimeType: string,
    userId: number,
    sourceApp: SourceApp = 'unknown',
    autoRelease: boolean = false,
    destinationPath?: string
  ): Promise<MediaInterception> {
    try {
      // Step 1: Intercept the media
      const interception = await this.interceptMedia(
        fileData,
        fileName,
        mimeType,
        userId,
        sourceApp
      );

      // Step 2: Scan the media
      const scannedInterception = await this.scanMedia(interception.id);

      // Step 3: Take appropriate action based on scan results
      if (scannedInterception.isMalicious) {
        // Quarantine malicious media
        return await this.quarantineMedia(scannedInterception.id);
      } else if (autoRelease) {
        // Auto-release safe media if requested
        return await this.releaseMedia(scannedInterception.id, destinationPath);
      }

      return scannedInterception;
    } catch (error) {
      gdprLogger.error(
        `Complete media processing error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'mediaInterceptor',
        userId
      );

      throw error;
    }
  }

  /**
   * Get the default destination path for a released media file
   * @param interception Interception record
   * @returns Default destination path based on platform and media type
   */
  private getDefaultDestination(interception: MediaInterception): string {
    let defaultDir: string;

    // Determine base directory based on platform
    switch (this.platform) {
      case 'ios':
        defaultDir = path.join(process.cwd(), 'downloads', 'ios_media');
        break;

      case 'android':
        defaultDir = path.join(process.cwd(), 'downloads', 'android_media');
        break;

      case 'windows':
        defaultDir = path.join(process.cwd(), 'downloads', 'windows_media');
        break;

      case 'macos':
        defaultDir = path.join(process.cwd(), 'downloads', 'macos_media');
        break;

      case 'web':
      default:
        defaultDir = path.join(process.cwd(), 'downloads', 'web_media');
    }

    // Append subdirectory based on media type
    defaultDir = path.join(defaultDir, interception.mediaType);

    // Append sanitized file name
    const extension = path.extname(interception.fileName);
    const sanitizedName = path.basename(interception.fileName, extension)
      .replace(/[^a-z0-9]/gi, '_')
      .slice(0, 50);

    return path.join(defaultDir, `${sanitizedName}_safe${extension}`);
  }

  /**
   * Clean up old interception records and files
   * @param maxAgeDays Maximum age in days to keep interception records
   */
  public async cleanupOldInterceptions(maxAgeDays: number = 7): Promise<void> {
    try {
      const now = new Date();
      const maxAgeMs = maxAgeDays * 24 * 60 * 60 * 1000;
      const expiredIds: string[] = [];

      // Identify expired interceptions
      for (const [id, interception] of this.interceptions.entries()) {
        const ageMs = now.getTime() - interception.interceptedAt.getTime();

        if (ageMs > maxAgeMs) {
          // Only delete from disk if not already deleted
          if (interception.status !== 'deleted') {
            try {
              await fs.unlink(interception.sandboxPath);
            } catch (error) {
              // Ignore error if file doesn't exist
              const err = error as NodeJS.ErrnoException;
              if (err.code !== 'ENOENT') {
                gdprLogger.error(
                  `Error deleting old file: ${err.message}`,
                  'mediaInterceptor'
                );
              }
            }
          }

          expiredIds.push(id);
        }
      }

      // Remove expired records
      for (const id of expiredIds) {
        this.interceptions.delete(id);
      }

      if (expiredIds.length > 0) {
        gdprLogger.info(
          `Cleaned up ${expiredIds.length} expired interception records`,
          'mediaInterceptor'
        );
      }
    } catch (error) {
      gdprLogger.error(
        `Cleanup error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'mediaInterceptor'
      );
    }
  }
}

// Export a singleton instance
export const mediaInterceptor = new MediaInterceptor();