/**
 * Simple Media Security Service
 * 
 * A stripped-down version that uses our test script to verify functionality
 */

import { log } from '../vite';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';
import * as os from 'os';
import * as crypto from 'crypto';

// Get directory path for the current module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PYTHON_SERVICES_DIR = path.join(__dirname, '..', 'python_services');

// Save buffer to temporary file
async function saveToTempFile(buffer: Buffer): Promise<string> {
  return new Promise((resolve, reject) => {
    const tempFileName = path.join(
      os.tmpdir(),
      `cygnil_${crypto.randomBytes(6).toString('hex')}`
    );

    fs.writeFile(tempFileName, buffer, (err) => {
      if (err) return reject(err);
      resolve(tempFileName);
    });
  });
}

// Execute Python test script
async function executeTestScript(args: string[] = []): Promise<any> {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(PYTHON_SERVICES_DIR, 'test_script.py');

    log(`Executing test script: ${scriptPath} ${args.join(' ')}`, 'simple-media');

    // Check if the script exists
    if (!fs.existsSync(scriptPath)) {
      log(`ERROR: Python script does not exist: ${scriptPath}`, 'simple-media');
      return reject(new Error(`Python script not found: ${scriptPath}`));
    }

    // Use python3 explicitly
    const pythonProcess = spawn('python3', [scriptPath, ...args]);

    let stdout = '';
    let stderr = '';

    // Collect stdout
    pythonProcess.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    // Collect stderr
    pythonProcess.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    // Add a timeout (10 seconds)
    const timeout = setTimeout(() => {
      pythonProcess.kill();
      log(`ERROR: Python script execution timed out`, 'simple-media');
      reject(new Error(`Python script execution timed out after 10 seconds`));
    }, 10000);

    // Handle process completion
    pythonProcess.on('close', (code) => {
      clearTimeout(timeout);
      if (code !== 0) {
        log(`Python script error (${code}): ${stderr}`, 'simple-media');
        reject(new Error(`Script failed with code ${code}: ${stderr}`));
        return;
      }

      try {
        // Log a truncated version of stdout for debugging
        log(`Python script raw output: ${stdout}`, 'simple-media');

        const result = JSON.parse(stdout);
        resolve(result);
      } catch (error: any) {
        log(`Failed to parse Python script output as JSON`, 'simple-media');

        // Return a structured error response
        resolve({
          error: true,
          message: "Failed to process media file",
          details: `Parse error: ${error.message}`,
          stdout: stdout
        });
      }
    });

    // Handle process errors
    pythonProcess.on('error', (error) => {
      clearTimeout(timeout);
      log(`Python process error: ${error}`, 'simple-media');
      reject(error);
    });
  });
}

export class SimpleMediaScanService {
  /**
   * Simplified media scan using the test script
   */
  async scanMedia(mediaBuffer: Buffer, fileName: string, mimeType: string): Promise<any> {
    try {
      // Save media to temp file for logging only
      const tempPath = await saveToTempFile(mediaBuffer);

      // Just log the file info and use the test script
      log(`Scanning media file: ${fileName} (${mimeType}), size: ${mediaBuffer.length} bytes`, 'simple-media');
      log(`Saved to temp file: ${tempPath}`, 'simple-media');

      // Run test script with filename
      const result = await executeTestScript([fileName]);

      // Add media details to result
      return {
        ...result,
        fileName,
        mimeType,
        fileSize: mediaBuffer.length,
        isSuspicious: false,
        confidence: 0.5,
        threatType: null,
        mediaType: mimeType.split('/')[0],
        scanResults: {
          securityAnalysis: {
            isSafe: true,
            threatLevel: "none",
            warnings: [],
            recommendations: ["This is a simplified scan for testing"]
          }
        },
        securityRecommendations: ["This is a simplified scan for testing"],
        finalVerdict: "Media scan completed successfully (test mode)"
      };
    } catch (error: any) {
      log(`Simple media scan error: ${error.message}`, 'simple-media');

      return {
        error: true,
        message: `Failed to scan media: ${error.message}`,
        fileName,
        isSuspicious: false,
        confidence: 0,
        threatType: null,
        mediaType: mimeType.split('/')[0],
        scanResults: {
          securityAnalysis: {
            isSafe: true,
            threatLevel: "unknown",
            warnings: [`Error during scan: ${error.message}`],
            recommendations: ["This is a simplified scan for testing"]
          }
        },
        securityRecommendations: ["This is a simplified scan for testing"],
        finalVerdict: "Media scan failed (test mode)"
      };
    }
  }
}

// Export an instance for use across the application
export const simpleMediaScanService = new SimpleMediaScanService();