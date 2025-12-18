/**
 * Secure Download Manager
 * 
 * A service for managing secure downloads of files.
 * Ensures files are properly scanned for security threats before
 * allowing users to download them.
 */

import * as fsPromises from 'fs/promises';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import axios from 'axios';
import { gdprLogger } from './gdpr-logger';
import { mediaInterceptor } from './media-interceptor';
import { imageAnalysisService, mediaSecurityService } from '../services';

// Status of a download
type DownloadStatus =
  'pending' |
  'scanning' |
  'verified_safe' |
  'verified_malicious' |
  'downloaded' |
  'deleted' |
  'expired' |
  'error';

// Type of content being downloaded
type ContentType = 'image' | 'video' | 'audio' | 'document' | 'application' | 'unknown';

// Interface for a download record
// Interface for a download record
interface Download {
  id: string;
  userId: number;
  url: string;
  fileName: string;
  filePath: string;
  contentType: ContentType;
  fileType: string; // compatibility with routes.ts (same as contentType for now)
  fileSize: number;
  state: DownloadStatus; // Renamed from status to state to match routes.ts
  threatType?: string;
  accessCount: number;
  lastAccessed?: Date;
  createdAt: Date;
  expiresAt: Date;
  completedAt?: Date;
  errorMessage?: string;
  scanResults?: any;
  metadata?: Record<string, any>;
  interceptionId?: string;
  // Aliases for compatibility if needed, but we'll stick to state
}

/**
 * SecureDownloadManager manages the secure downloading of files,
 * ensuring they are properly scanned for security threats.
 */
export class SecureDownloadManager {
  private downloads: Map<string, Download> = new Map();
  private readonly downloadDir: string;
  private readonly expirationDays: number = 1; // Downloads expire after 1 day

  constructor() {
    this.downloadDir = path.join(process.cwd(), 'temp_downloads', 'secure_downloads');
    this.init();
    this.scheduleCleanup();
  }

  /**
   * Initialize the download manager
   */
  private async init(): Promise<void> {
    try {
      await fsPromises.mkdir(this.downloadDir, { recursive: true });
      gdprLogger.info('Secure download directory initialized', 'secureDownloadManager');
    } catch (error) {
      gdprLogger.error(
        `Failed to initialize secure download directory: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'secureDownloadManager'
      );
    }
  }

  /**
   * Schedule periodic cleanup of expired downloads
   */
  private scheduleCleanup(): void {
    // Run cleanup once at startup
    this.cleanupExpiredDownloads();

    // Schedule hourly cleanup
    setInterval(() => this.cleanupExpiredDownloads(), 60 * 60 * 1000);
  }

  /**
   * Clean up expired downloads
   */
  private async cleanupExpiredDownloads(): Promise<void> {
    const now = new Date();

    for (const [id, download] of this.downloads.entries()) {
      if (download.expiresAt < now) {
        try {
          await this.deleteDownload(id);
          gdprLogger.info(`Expired download automatically deleted: ${id}`, 'secureDownloadManager', download.userId);
        } catch (error) {
          gdprLogger.error(
            `Failed to delete expired download: ${error instanceof Error ? error.message : 'Unknown error'}`,
            'secureDownloadManager',
            download.userId,
            { downloadId: id }
          );
        }
      }
    }
  }

  /**
   * Detect content type from file extension or MIME type
   */
  private detectContentType(fileName: string, mimeType?: string): ContentType {
    if (mimeType) {
      if (mimeType.startsWith('image/')) return 'image';
      if (mimeType.startsWith('video/')) return 'video';
      if (mimeType.startsWith('audio/')) return 'audio';
      if (mimeType.startsWith('application/pdf')) return 'document';
      if (mimeType.startsWith('application/msword')) return 'document';
      if (mimeType.startsWith('application/vnd.openxmlformats-officedocument')) return 'document';
      if (mimeType.startsWith('text/')) return 'document';
      if (mimeType.startsWith('application/')) return 'application';
    }

    const ext = path.extname(fileName).toLowerCase();

    // Image extensions
    if (['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.svg', '.tiff', '.heic', '.heif'].includes(ext)) {
      return 'image';
    }

    // Video extensions
    if (['.mp4', '.mov', '.avi', '.wmv', '.flv', '.webm', '.mkv', '.m4v', '.3gp'].includes(ext)) {
      return 'video';
    }

    // Audio extensions
    if (['.mp3', '.wav', '.ogg', '.m4a', '.flac', '.aac', '.wma'].includes(ext)) {
      return 'audio';
    }

    // Document extensions
    if (['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx', '.txt', '.rtf', '.odt'].includes(ext)) {
      return 'document';
    }

    // Application extensions
    if (['.exe', '.dll', '.app', '.dmg', '.apk', '.ipa', '.jar', '.msi'].includes(ext)) {
      return 'application';
    }

    return 'unknown';
  }

  /**
   * Generate a secure file path for the download
   */
  private generateFilePath(fileName: string): string {
    const uniqueId = crypto.randomBytes(8).toString('hex');
    const sanitizedFileName = path.basename(fileName).replace(/[^a-zA-Z0-9.-]/g, '_');
    return path.join(this.downloadDir, `${uniqueId}_${sanitizedFileName}`);
  }

  /**
   * Create a new download request
   */
  public async initDownload(
    userId: number,
    url: string,
    fileName: string,
    fileType: string,
    _ipAddress: string
  ): Promise<Download> {
    // Generate a unique ID for the download
    const id = crypto.randomBytes(16).toString('hex');

    // Detect content type
    const contentType = this.detectContentType(fileName, fileType);

    // Generate file path
    const filePath = this.generateFilePath(fileName);

    // Calculate expiration date (1 day from now)
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + this.expirationDays);

    // Create download record
    const download: Download = {
      id,
      userId,
      url,
      fileName,
      filePath,
      contentType,
      fileType: contentType,
      fileSize: 0,
      state: 'pending', // Renamed from status. status -> state
      accessCount: 0,
      createdAt: new Date(),
      expiresAt,
    };

    // Store the download record
    this.downloads.set(id, download);

    gdprLogger.info(
      `Secure download request created: ${fileName}`,
      'secureDownloadManager',
      userId,
      {
        downloadId: id,
        url,
        contentType
      }
    );

    return download;
  }

  /**
   * Start downloading and scanning the file
   */
  public async processDownload(downloadId: string): Promise<Download> {
    const download = this.downloads.get(downloadId);

    if (!download) {
      throw new Error(`Download not found: ${downloadId}`);
    }

    if (download.state !== 'pending') {
      return download; // Already processing or completed
    }

    try {
      // Update status to scanning
      download.state = 'scanning';
      this.downloads.set(downloadId, download);

      gdprLogger.info(
        `Starting download and scan: ${download.fileName}`,
        'secureDownloadManager',
        download.userId,
        { downloadId }
      );

      // Download the file
      const { fileBuffer, fileSize } = await this.downloadFile(download.url);

      // Update file size
      download.fileSize = fileSize;
      this.downloads.set(downloadId, download);

      // Use the Media Interceptor to handle the file securely
      const interception = await mediaInterceptor.interceptMedia(
        fileBuffer,
        download.fileName,
        'application/octet-stream', // Default MIME type
        download.userId,
        'browser' // Source app
      );

      // Store the interception ID for reference
      download.interceptionId = interception.id;
      this.downloads.set(downloadId, download);

      // Scan the file through the media interceptor
      const scannedInterception = await mediaInterceptor.scanMedia(interception.id);

      // Update download record with scan results
      download.scanResults = scannedInterception.scanResults;
      download.state = scannedInterception.isMalicious ? 'verified_malicious' : 'verified_safe';
      download.completedAt = new Date();

      if (scannedInterception.isMalicious) {
        // Quarantine the file if malicious
        await mediaInterceptor.quarantineMedia(interception.id);

        gdprLogger.warn(
          `Malicious file detected in download: ${download.fileName}`,
          'secureDownloadManager',
          download.userId,
          {
            downloadId,
            threatType: scannedInterception.threatType
          }
        );
      } else {
        // Copy the file to the download location if safe
        await fsPromises.copyFile(scannedInterception.sandboxPath, download.filePath);

        gdprLogger.info(
          `File verified as safe and ready for download: ${download.fileName}`,
          'secureDownloadManager',
          download.userId,
          { downloadId }
        );
      }

      // Update the download record
      this.downloads.set(downloadId, download);

      return download;
    } catch (error) {
      // Update status to error
      download.state = 'error';
      download.errorMessage = error instanceof Error ? error.message : 'Unknown error';
      this.downloads.set(downloadId, download);

      gdprLogger.error(
        `Download processing failed: ${download.errorMessage}`,
        'secureDownloadManager',
        download.userId,
        { downloadId, url: download.url }
      );

      throw error;
    }
  }

  /**
   * Download a file from a URL
   */
  private async downloadFile(url: string): Promise<{ fileBuffer: Buffer, fileSize: number }> {
    try {
      const response = await axios.get(url, {
        responseType: 'arraybuffer',
        headers: {
          'User-Agent': 'Cygnil-SecureDownloader/1.0',
        },
        maxContentLength: 500 * 1024 * 1024, // 500MB max size
        timeout: 60000, // 60 second timeout
      });

      const fileBuffer = Buffer.from(response.data);
      const fileSize = fileBuffer.length;

      return { fileBuffer, fileSize };
    } catch (error) {
      throw new Error(`Failed to download file: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Get a download record by ID
   */
  public getDownload(downloadId: string): Download | undefined {
    return this.downloads.get(downloadId);
  }

  /**
   * Get all downloads for a user
   */
  public getUserDownloads(userId: number): Download[] {
    const userDownloads: Download[] = [];

    for (const download of this.downloads.values()) {
      if (download.userId === userId) {
        userDownloads.push(download);
      }
    }

    return userDownloads;
  }

  /**
   * Mark a download as downloaded
   */
  public markAsDownloaded(downloadId: string): Download {
    const download = this.downloads.get(downloadId);

    if (!download) {
      throw new Error(`Download not found: ${downloadId}`);
    }

    if (download.state !== 'verified_safe') {
      throw new Error(`Cannot mark download as downloaded: ${download.state}`);
    }

    download.state = 'downloaded';
    download.completedAt = new Date();
    this.downloads.set(downloadId, download);

    gdprLogger.info(
      `File downloaded by user: ${download.fileName}`,
      'secureDownloadManager',
      download.userId,
      { downloadId }
    );

    return download;
  }

  /**
   * Delete a download
   */
  public async deleteDownload(downloadId: string): Promise<boolean> {
    const download = this.downloads.get(downloadId);

    if (!download) {
      return false;
    }

    try {
      // Delete the file if it exists
      try {
        await fsPromises.access(download.filePath);
        await fsPromises.unlink(download.filePath);
      } catch (error) {
        // File doesn't exist, ignore
      }

      // Update status to deleted
      download.state = 'deleted';
      this.downloads.set(downloadId, download);

      gdprLogger.info(
        `Download deleted: ${download.fileName}`,
        'secureDownloadManager',
        download.userId,
        { downloadId }
      );

      return true;
    } catch (error) {
      gdprLogger.error(
        `Failed to delete download: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'secureDownloadManager',
        download.userId,
        { downloadId }
      );

      return false;
    }
  }

  /**
   * Delete all downloads for a user (GDPR right to be forgotten)
   */
  public async deleteUserDownloads(userId: number): Promise<number> {
    const userDownloads = this.getUserDownloads(userId);
    let deletedCount = 0;

    for (const download of userDownloads) {
      const success = await this.deleteDownload(download.id);
      if (success) {
        deletedCount++;
      }
    }

    gdprLogger.info(
      `Deleted ${deletedCount} downloads for user`,
      'secureDownloadManager',
      userId
    );

    return deletedCount;
  }

  /**
   * Access a download (updates stats)
   */
  public accessDownload(downloadId: string, _ipAddress: string): void {
    const download = this.downloads.get(downloadId);
    if (!download) return;

    download.accessCount++;
    download.lastAccessed = new Date();
    this.downloads.set(downloadId, download);
  }

  /**
    * Get file as a stream for downloading
    */
  public getDownloadStream(downloadId: string): fs.ReadStream | null {
    const download = this.downloads.get(downloadId);

    if (!download) {
      return null;
    }

    if (download.state !== 'verified_safe' && download.state !== 'downloaded') {
      return null;
    }

    try {
      // Create a read stream for the file
      const fileStream = fs.createReadStream(download.filePath);

      // Mark as downloaded if not already
      if (download.state === 'verified_safe') {
        this.markAsDownloaded(downloadId);
      }

      return fileStream;
    } catch (error) {
      return null;
    }
  }

  // Rename getter for compatibility
  public async getFileStream(downloadId: string): Promise<{ stream: NodeJS.ReadableStream, fileName: string, fileSize: number }> {
    const stream = this.getDownloadStream(downloadId);
    if (!stream) throw new Error("Failed");
    const download = this.downloads.get(downloadId)!;
    return {
      stream,
      fileName: download.fileName,
      fileSize: download.fileSize
    }
  }


  /**
   * Get basic details about a download (for public exposure)
   */
  public getDownloadDetails(downloadId: string): {
    id: string;
    fileName: string;
    contentType: ContentType;
    state: DownloadStatus; // Changed from status to state
    isMalicious: boolean;
    fileSize: number;
    createdAt: Date;
  } | undefined {
    const download = this.downloads.get(downloadId);

    if (!download) {
      return undefined;
    }

    return {
      id: download.id,
      fileName: download.fileName,
      contentType: download.contentType,
      state: download.state, // Mapped state to state
      isMalicious: download.state === 'verified_malicious',
      fileSize: download.fileSize,
      createdAt: download.createdAt,
    };
  }

  /**
   * Check if a download is safe
   */
  public isDownloadSafe(downloadId: string): boolean {
    const download = this.downloads.get(downloadId);

    if (!download) {
      return false;
    }

    return download.state === 'verified_safe' || download.state === 'downloaded';
  }

  /**
   * Get malware information for a malicious download
   */
  public getMalwareInfo(downloadId: string): any {
    const download = this.downloads.get(downloadId);

    if (!download || download.state !== 'verified_malicious') {
      return null;
    }

    return download.scanResults;
  }
}

// Export singleton instance
export const secureDownloadManager = new SecureDownloadManager();