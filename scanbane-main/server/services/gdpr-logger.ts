/**
 * GDPR-Compliant Logging System
 * 
 * This service provides logging capabilities that comply with GDPR requirements
 * by automatically masking sensitive information and implementing proper
 * data retention policies.
 */

import fs from 'fs/promises';
import path from 'path';
import { createWriteStream, WriteStream } from 'fs';
import { format } from 'util';

// Log levels
export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  component: string;
  userId?: string; // Anonymized user ID
  metadata?: any;
}

/**
 * Class providing GDPR-compliant logging services
 * - Auto-masks PII data
 * - Implements data retention policies
 * - Provides audit trail for security events
 */
export class GDPRLogger {
  private logsDir: string;
  private currentStream: WriteStream | null = null;
  private currentLogDate: string = '';
  private readonly logRetentionDays: number = 90; // Default retention is 90 days
  private readonly sensitivePatterns: RegExp[] = [
    // Email addresses
    /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
    // Phone numbers (various formats)
    /\b\+?[0-9]{1,3}[-\s.]?[(]?[0-9]{1,3}[)]?[-\s.]?[0-9]{2,4}[-\s.]?[0-9]{2,4}[-\s.]?[0-9]{2,4}\b/g,
    // IP addresses
    /\b(?:\d{1,3}\.){3}\d{1,3}\b/g,
    // Credit card numbers
    /\b(?:\d{4}[-\s]?){3}\d{4}\b/g,
    // Social security numbers
    /\b\d{3}[-\s]?\d{2}[-\s]?\d{4}\b/g,
    // API keys and tokens (common patterns)
    /\b(sk|pk|api|key|token|secret)[-_][A-Za-z0-9]{10,}\b/gi,
    // Passwords in URLs or text
    /\bpassword=([^&]*)/gi,
    // Authentication tokens and JWTs
    /\b[A-Za-z0-9-_]{20,}\.[A-Za-z0-9-_]{40,}\.[A-Za-z0-9-_]{20,}\b/g,
  ];

  constructor() {
    this.logsDir = path.join(process.cwd(), 'logs');
    this.initLogDirectory();
    this.scheduleDailyCleanup();
  }

  /**
   * Initialize the logs directory
   */
  private async initLogDirectory(): Promise<void> {
    try {
      await fs.mkdir(this.logsDir, { recursive: true });
      this.debug('Log directory initialized', 'gdprLogger');
    } catch (error) {
      console.error('Failed to initialize log directory:', error);
    }
  }

  /**
   * Schedule daily cleanup of old logs
   */
  private scheduleDailyCleanup(): void {
    // Run cleanup once at startup
    this.cleanupOldLogs();

    // Schedule daily at midnight
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(now.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const timeUntilMidnight = tomorrow.getTime() - now.getTime();

    setTimeout(() => {
      this.cleanupOldLogs();
      // Set up daily interval
      setInterval(() => this.cleanupOldLogs(), 24 * 60 * 60 * 1000);
    }, timeUntilMidnight);
  }

  /**
   * Clean up logs older than retention period
   */
  private async cleanupOldLogs(): Promise<void> {
    try {
      const files = await fs.readdir(this.logsDir);
      const now = new Date();
      const cutoffDate = new Date(now);
      cutoffDate.setDate(now.getDate() - this.logRetentionDays);

      for (const file of files) {
        if (file.endsWith('.log')) {
          try {
            // Extract date from filename (format: YYYY-MM-DD.log)
            const dateStr = file.split('.')[0];
            const fileDate = new Date(dateStr);

            if (!isNaN(fileDate.getTime()) && fileDate < cutoffDate) {
              const filePath = path.join(this.logsDir, file);
              await fs.unlink(filePath);
              console.log(`Deleted old log file: ${file}`);
            }
          } catch (error) {
            console.error(`Error processing log file ${file}:`, error);
          }
        }
      }
    } catch (error) {
      console.error('Failed to clean up old logs:', error);
    }
  }

  /**
   * Get log stream for the current day
   */
  private getLogStream(): WriteStream {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    if (this.currentStream && this.currentLogDate === today) {
      return this.currentStream;
    }

    // Close existing stream if it exists
    if (this.currentStream) {
      this.currentStream.end();
      this.currentStream = null;
    }

    // Create a new stream for today
    const logFile = path.join(this.logsDir, `${today}.log`);
    this.currentStream = createWriteStream(logFile, { flags: 'a' });
    this.currentLogDate = today;

    return this.currentStream;
  }

  /**
   * Anonymize user ID to maintain privacy while allowing for audit
   */
  private anonymizeUserId(userId?: number): string | undefined {
    if (!userId) return undefined;

    // Convert to string and hash with a simple algorithm for logging purposes
    // This is not cryptographically secure, but provides pseudonymization
    const userIdStr = userId.toString();
    let hash = 0;

    for (let i = 0; i < userIdStr.length; i++) {
      const char = userIdStr.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }

    return `user_${Math.abs(hash).toString(16)}`;
  }

  /**
   * Mask sensitive information in log message
   */
  private maskSensitiveInfo(message: string): string {
    let maskedMessage = message;

    this.sensitivePatterns.forEach(pattern => {
      maskedMessage = maskedMessage.replace(pattern, '***REDACTED***');
    });

    return maskedMessage;
  }

  /**
   * Public alias for masking sensitive info, useful for URL logging
   */
  public maskUrl(url: string): string {
    return this.maskSensitiveInfo(url);
  }

  /**
   * Write a log entry to the current log file
   */
  private writeLog(entry: LogEntry): void {
    try {
      const stream = this.getLogStream();
      const serialized = JSON.stringify(entry);
      stream.write(serialized + '\n');
    } catch (error) {
      console.error('Failed to write log:', error);
    }
  }

  /**
   * Format a log message with metadata
   */
  private formatLogMessage(message: string, metadata?: any): string {
    if (!metadata) return message;

    try {
      const metadataStr = JSON.stringify(metadata);
      return `${message} ${metadataStr}`;
    } catch (error) {
      return `${message} [Error formatting metadata]`;
    }
  }

  /**
   * Log a debug message
   */
  public debug(message: string, component: string, userId?: number, metadata?: any): void {
    const formattedMessage = this.formatLogMessage(message, metadata);
    const maskedMessage = this.maskSensitiveInfo(formattedMessage);

    this.writeLog({
      timestamp: new Date().toISOString(),
      level: LogLevel.DEBUG,
      message: maskedMessage,
      component,
      userId: this.anonymizeUserId(userId),
      metadata,
    });
  }

  /**
   * Log an informational message
   */
  public info(message: string, component: string, userId?: number, metadata?: any): void {
    const formattedMessage = this.formatLogMessage(message, metadata);
    const maskedMessage = this.maskSensitiveInfo(formattedMessage);

    this.writeLog({
      timestamp: new Date().toISOString(),
      level: LogLevel.INFO,
      message: maskedMessage,
      component,
      userId: this.anonymizeUserId(userId),
      metadata,
    });
  }

  /**
   * Log a warning message
   */
  public warn(message: string, component: string, userId?: number, metadata?: any): void {
    const formattedMessage = this.formatLogMessage(message, metadata);
    const maskedMessage = this.maskSensitiveInfo(formattedMessage);

    this.writeLog({
      timestamp: new Date().toISOString(),
      level: LogLevel.WARN,
      message: maskedMessage,
      component,
      userId: this.anonymizeUserId(userId),
      metadata,
    });
  }

  /**
   * Log an error message
   */
  public error(message: string, component: string, userId?: number, metadata?: any): void {
    const formattedMessage = this.formatLogMessage(message, metadata);
    const maskedMessage = this.maskSensitiveInfo(formattedMessage);

    this.writeLog({
      timestamp: new Date().toISOString(),
      level: LogLevel.ERROR,
      message: maskedMessage,
      component,
      userId: this.anonymizeUserId(userId),
      metadata,
    });
  }

  /**
   * Get logs for a specific date range
   * Used for audit purposes when needed
   */
  public async getLogs(
    startDate: Date,
    endDate: Date,
    level?: LogLevel,
    component?: string
  ): Promise<LogEntry[]> {
    const logs: LogEntry[] = [];

    try {
      // Convert dates to ISO format strings for comparison
      const startIso = startDate.toISOString().split('T')[0];
      const endIso = endDate.toISOString().split('T')[0];

      // Get all log files in the date range
      const files = await fs.readdir(this.logsDir);
      const logFiles = files
        .filter(file => file.endsWith('.log'))
        .filter(file => {
          const dateStr = file.split('.')[0];
          return dateStr >= startIso && dateStr <= endIso;
        })
        .sort(); // Sort by date (filename)

      // Read and parse each log file
      for (const file of logFiles) {
        const filePath = path.join(this.logsDir, file);
        const content = await fs.readFile(filePath, 'utf-8');
        const lines = content.split('\n').filter(line => line.trim());

        for (const line of lines) {
          try {
            const entry: LogEntry = JSON.parse(line);

            // Apply filters
            if (level && entry.level !== level) continue;
            if (component && entry.component !== component) continue;

            logs.push(entry);
          } catch (error) {
            console.error(`Failed to parse log entry: ${line}`, error);
          }
        }
      }

      return logs;
    } catch (error) {
      console.error('Failed to get logs:', error);
      return [];
    }
  }

  /**
   * Get logs for a specific user
   * Used for data subject access requests under GDPR
   */
  public async getUserLogs(userId: number): Promise<LogEntry[]> {
    const anonymizedId = this.anonymizeUserId(userId);
    const logs: LogEntry[] = [];

    try {
      const files = await fs.readdir(this.logsDir);
      const logFiles = files.filter(file => file.endsWith('.log')).sort();

      for (const file of logFiles) {
        const filePath = path.join(this.logsDir, file);
        const content = await fs.readFile(filePath, 'utf-8');
        const lines = content.split('\n').filter(line => line.trim());

        for (const line of lines) {
          try {
            const entry: LogEntry = JSON.parse(line);
            if (entry.userId === anonymizedId) {
              logs.push(entry);
            }
          } catch (error) {
            // Skip invalid entries
          }
        }
      }

      return logs;
    } catch (error) {
      console.error('Failed to get user logs:', error);
      return [];
    }
  }

  /**
   * Delete logs for a specific user
   * Used for GDPR right to be forgotten
   */
  public async deleteUserLogs(userId: number): Promise<number> {
    const anonymizedId = this.anonymizeUserId(userId);
    let deletedCount = 0;

    try {
      const files = await fs.readdir(this.logsDir);
      const logFiles = files.filter(file => file.endsWith('.log'));

      for (const file of logFiles) {
        const filePath = path.join(this.logsDir, file);
        const content = await fs.readFile(filePath, 'utf-8');
        const lines = content.split('\n');

        const filteredLines = lines.filter(line => {
          if (!line.trim()) return true; // Keep empty lines

          try {
            const entry: LogEntry = JSON.parse(line);
            if (entry.userId === anonymizedId) {
              deletedCount++;
              return false; // Filter out this user's logs
            }
            return true; // Keep other logs
          } catch (error) {
            return true; // Keep invalid entries
          }
        });

        if (lines.length !== filteredLines.length) {
          // Write back the filtered log file
          await fs.writeFile(filePath, filteredLines.join('\n'));
        }
      }

      return deletedCount;
    } catch (error) {
      console.error('Failed to delete user logs:', error);
      return 0;
    }
  }
}

// Export singleton instance for use throughout the application
export const gdprLogger = new GDPRLogger();