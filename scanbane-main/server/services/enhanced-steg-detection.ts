/**
 * Enhanced Steganography Detection Service
 * 
 * Provides integration with the Python-based enhanced steganography detector
 * which implements multiple detection algorithms:
 * - LSB (Least Significant Bit) detection
 * - Chi-square statistical testing
 * - RS analysis
 * - Sample pairs analysis
 * - Bit plane correlation
 * - Histogram analysis
 * - Entropy analysis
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

// Execute Python enhanced steganography detector
async function executeStegDetector(imagePath: string): Promise<any> {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(PYTHON_SERVICES_DIR, 'fast_steg_detector.py');

    log(`Executing enhanced steg detector: ${scriptPath} ${imagePath}`, 'steg-detection');

    // Check if the script exists
    if (!fs.existsSync(scriptPath)) {
      log(`ERROR: Python script does not exist: ${scriptPath}`, 'steg-detection');
      return reject(new Error(`Python script not found: ${scriptPath}`));
    }

    // Use python3 explicitly
    const pythonProcess = spawn('python3', [scriptPath, imagePath]);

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

    // Add a timeout (30 seconds)
    const timeout = setTimeout(() => {
      pythonProcess.kill();
      log(`ERROR: Python script execution timed out`, 'steg-detection');
      reject(new Error(`Python script execution timed out after 30 seconds`));
    }, 30000);

    // Handle process completion
    pythonProcess.on('close', (code) => {
      clearTimeout(timeout);
      if (code !== 0) {
        log(`Steg detector error (${code}): ${stderr}`, 'steg-detection');
        reject(new Error(`Script failed with code ${code}: ${stderr}`));
        return;
      }

      try {
        // Log a truncated version of stdout for debugging
        log(`Steg detector raw output (first 200 chars): ${stdout.substring(0, 200)}${stdout.length > 200 ? '...' : ''}`, 'steg-detection');

        const result = JSON.parse(stdout);
        resolve(result);
      } catch (error: any) {
        log(`Failed to parse steg detector output as JSON`, 'steg-detection');

        // Try to extract JSON from potential mixed output
        const jsonMatch = stdout.match(/({[\s\S]*})/);
        if (jsonMatch) {
          try {
            const extractedJson = JSON.parse(jsonMatch[0]);
            log('Successfully extracted JSON from mixed output', 'steg-detection');
            resolve(extractedJson);
            return;
          } catch (extractErr) {
            log(`Failed to extract JSON from mixed output`, 'steg-detection');
          }
        }

        // If JSON extraction fails, send a safer error response
        resolve({
          hasSteganography: false,
          confidence: 0,
          error: `Failed to parse detector output: ${error.message}`,
          confidenceLevel: "error"
        });
      }
    });

    // Handle process errors
    pythonProcess.on('error', (error) => {
      clearTimeout(timeout);
      log(`Steg detector process error: ${error}`, 'steg-detection');
      reject(error);
    });
  });
}

export class EnhancedStegDetectionService {
  /**
   * Detect steganography in an image using multiple advanced algorithms
   * 
   * @param imageBuffer Buffer containing the image data
   * @param fileName Original file name for logging purposes
   */
  async detectSteganography(imageBuffer: Buffer, fileName: string): Promise<{
    hasSteganography: boolean;
    confidence: number;
    confidenceLevel: string;
    category?: string;
    explanation?: string;
    details?: string[];
    suspiciousFlags?: string[];
    metadata?: any;
    analysis?: any;
    error?: string;
  }> {
    try {
      // Save image to temp file for passing to Python
      const tempPath = await saveToTempFile(imageBuffer);

      log(`Analyzing image for steganography: ${fileName}, size: ${imageBuffer.length} bytes`, 'steg-detection');
      log(`Saved to temp file: ${tempPath}`, 'steg-detection');

      // Run enhanced steganography detector
      const result = await executeStegDetector(tempPath);

      // Clean up temp file
      fs.unlink(tempPath, (err) => {
        if (err) log(`Warning: Failed to delete temp file ${tempPath}: ${err}`, 'steg-detection');
      });

      // Return detection results
      return {
        hasSteganography: result.hasSteganography || false,
        confidence: result.confidence || 0,
        confidenceLevel: result.confidenceLevel || 'unknown',
        category: result.category,
        explanation: result.explanation,
        details: result.details,
        suspiciousFlags: result.suspiciousFlags,
        metadata: result.metadata,
        analysis: result.analysis,
        error: result.error
      };
    } catch (error: any) {
      log(`Enhanced steg detection error: ${error.message}`, 'steg-detection');

      return {
        hasSteganography: false,
        confidence: 0,
        confidenceLevel: 'error',
        explanation: `Failed to analyze image: ${error.message}`,
        error: error.message
      };
    }
  }
}

// Export an instance for use across the application
export const enhancedStegDetectionService = new EnhancedStegDetectionService();