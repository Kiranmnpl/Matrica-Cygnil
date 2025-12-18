import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer } from 'ws';
import { storage } from "./storage";
import { setupAuth } from "./auth";
import { scanResults, urlScanSchema, ScanResult } from "@shared/schema";
import { eq } from "drizzle-orm";
import multer from "multer";
import path from "path";
import { ZodError } from "zod";
import { log } from "./vite";
import { gdprLogger, LogLevel } from "./services/gdpr-logger";
import * as fs from "fs/promises";

// Import services
import {
  urlAnalysisService,
  fileAnalysisService,
  imageAnalysisService,
  apkAnalysisService,
  mediaSecurityService,
  securityRiskTranslator
} from "./services";
import { simpleMediaScanService } from "./services/simple-media-scan";
import { enhancedStegDetectionService } from "./services/enhanced-steg-detection";
import { UrlInterceptor, urlInterceptor, Platform as UrlPlatform, MessagingApp } from "./services/url-interceptor";
import { MediaInterceptor, Platform, SourceApp, mediaInterceptor } from "./services/media-interceptor";
import { secureDownloadManager } from "./services/secure-download-manager";
import { voucherManager, VoucherType } from "./services/voucher-manager";

// Media interceptor is already initialized and imported from media-interceptor.ts

// Setup file upload
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit for media files
  fileFilter: (_req, file, cb) => {
    // Check file types - expanded to include APK, audio, video and more formats
    if (file.mimetype.startsWith('image/') ||
      file.mimetype.startsWith('audio/') ||
      file.mimetype.startsWith('video/') ||
      file.mimetype === 'application/pdf' ||
      file.mimetype === 'application/zip' ||
      file.mimetype === 'application/x-msdownload' ||
      file.mimetype === 'application/x-msi' ||
      file.mimetype === 'application/vnd.android.package-archive' ||
      file.mimetype === 'application/octet-stream' ||
      // Common audio/video extensions
      file.originalname.match(/\.(mp3|wav|ogg|flac|mp4|mkv|avi|mov|webm|wmv)$/i) ||
      file.originalname.endsWith('.apk')) {
      cb(null, true);
    } else {
      cb(null, false);
    }
  }
});

// Check if user has scans available
async function checkTrialLimit(req: any, res: any, next: any) {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ message: "Authentication required" });
  }

  // Special user 'suyog' gets unlimited scans
  if (req.user.username === 'suyog') {
    console.log("Special user detected: Unlimited scans granted");
    return next();
  }

  // Admin users bypass scan limits
  if (req.user.role === 'admin') {
    return next();
  }

  // Get the user with their current scan count
  const user = await storage.getUser(req.user!.id);
  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }

  const { scansUsed = 0, scansLimit = 3, subscriptionTier = 'free' } = user;

  // Premium users have unlimited scans
  if (subscriptionTier !== 'free') {
    return next();
  }

  // Check if user has reached their trial scan limit (3 scans for free users)
  if (scansUsed >= scansLimit) {
    return res.status(403).json({
      message: "You have reached your free scan limit (3 scans). Please upgrade to premium for unlimited scans.",
      scansUsed,
      scansLimit
    });
  }

  // User has scans remaining, proceed
  next();
}

// Middleware to check if user is an admin
function requireAdmin(req: any, res: any, next: any) {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ message: "Authentication required" });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: "Admin privileges required" });
  }

  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication routes
  setupAuth(app);

  // URL scan endpoint
  app.post("/api/scan/url", checkTrialLimit, async (req, res) => {
    try {
      const { url } = urlScanSchema.parse(req.body);
      const userId = req.user?.id;

      // GDPR-compliant logging of URL scan request
      gdprLogger.info(
        `URL scan initiated for domain ${new URL(url).hostname}`,
        'urlScan',
        userId,
        { scanType: 'url' }
      );

      // Increment user's scan count
      if (userId) await storage.updateUserScans(userId);

      // Scan the URL with comprehensive analysis
      const analysisResult = await urlAnalysisService.analyzeUrl(url);

      // Map result to expected format
      const scanResult = {
        result: analysisResult.isMalicious ? "malicious" : "safe",
        threatType: analysisResult.threatType,
        details: {
          confidence: Math.floor(analysisResult.confidence * 100),
          detectionTime: new Date().toISOString(),
          explanation: analysisResult.finalVerdict,
          scanServices: Object.keys(analysisResult.scanResults).filter(
            key => (analysisResult.scanResults as any)[key] !== null
          )
        },
        scanDetails: analysisResult.scanResults
      };

      // Log scan result in GDPR-compliant way
      gdprLogger.info(
        `URL scan completed with result: ${scanResult.result}`,
        'urlScan',
        userId,
        {
          result: scanResult.result,
          threatType: scanResult.threatType
        }
      );

      // Store scan result
      const newScan = await storage.createScanResult({
        userId: userId,
        scanType: "url",
        targetName: url,
        result: scanResult.result,
        threatType: scanResult.threatType,
        details: scanResult.details
      });

      res.status(200).json({
        scanId: newScan.id,
        ...scanResult,
        scansUsed: (req.user!.scansUsed || 0) + 1,
        target: url
      });
    } catch (error) {
      // GDPR-compliant error logging
      gdprLogger.error(
        `URL scan error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'urlScan',
        req.user?.id
      );
      log(`URL scan error: ${error}`, 'routes');
      if (error instanceof ZodError) {
        return res.status(400).json({
          message: "Invalid URL format",
          errors: error.errors
        });
      }
      res.status(500).json({ message: "Failed to scan URL" });
    }
  });

  // File scan endpoint
  app.post("/api/scan/file", checkTrialLimit, upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded or invalid file type" });
      }

      const userId = req.user?.id;

      // GDPR-compliant logging of file scan request
      gdprLogger.info(
        `File scan initiated for file type: ${req.file.mimetype}`,
        'fileScan',
        userId,
        {
          fileType: req.file.mimetype,
          fileSize: req.file.size
        }
      );

      // Increment user's scan count
      if (userId) await storage.updateUserScans(userId);

      // Check if file is APK
      const isApk = req.file.originalname.toLowerCase().endsWith('.apk') ||
        req.file.mimetype === 'application/vnd.android.package-archive';

      // Perform appropriate analysis
      let analysisResult;
      if (isApk) {
        gdprLogger.info(`Processing APK file`, 'fileScan', userId);
        log(`Processing APK file: ${req.file.originalname}`, 'routes');
        analysisResult = await apkAnalysisService.analyzeApk(
          req.file.buffer,
          req.file.originalname
        );
      } else {
        gdprLogger.info(`Processing generic file`, 'fileScan', userId);
        log(`Processing generic file: ${req.file.originalname}`, 'routes');
        analysisResult = await fileAnalysisService.analyzeFile(
          req.file.buffer,
          req.file.originalname,
          req.file.mimetype
        );
      }

      // Map result to expected format
      const scanResult = {
        result: analysisResult.isMalicious ? "malicious" : "safe",
        threatType: analysisResult.threatType,
        details: {
          confidence: Math.floor(analysisResult.confidence * 100),
          detectionTime: new Date().toISOString(),
          fileType: req.file.mimetype,
          fileSize: req.file.size,
          explanation: analysisResult.finalVerdict,
          isApk,
          scanServices: Object.keys(analysisResult.scanResults).filter(
            key => (analysisResult.scanResults as any)[key] !== null
          )
        },
        scanDetails: analysisResult.scanResults
      };

      // Store scan result
      const newScan = await storage.createScanResult({
        userId: req.user!.id,
        scanType: isApk ? "apk" : "file",
        targetName: req.file.originalname,
        result: scanResult.result,
        threatType: scanResult.threatType,
        details: scanResult.details
      });

      res.status(200).json({
        scanId: newScan.id,
        ...scanResult,
        scansUsed: (req.user!.scansUsed || 0) + 1,
        target: req.file.originalname
      });
    } catch (error) {
      log(`File scan error: ${error}`, 'routes');
      res.status(500).json({ message: "Failed to scan file" });
    }
  });

  // Image scan endpoint
  app.post("/api/scan/image", checkTrialLimit, upload.single('image'), async (req, res) => {
    try {
      console.log("Image scan request received:", {
        hasFile: !!req.file,
        contentType: req.headers['content-type'],
        fieldNames: req.body ? Object.keys(req.body) : []
      });

      if (!req.file || !req.file.mimetype.startsWith('image/')) {
        return res.status(400).json({ message: "No image uploaded or invalid image type" });
      }

      console.log("Image file details:", {
        fileName: req.file.originalname,
        fileSize: req.file.size,
        mimeType: req.file.mimetype
      });

      // Increment user's scan count
      await storage.updateUserScans(req.user!.id);

      // Use the enhanced steganography detection service for image analysis
      console.log("Using enhanced steganography detection service for image scanning");

      // 1. Run the simple media scan for basic file analysis
      const basicAnalysis = await simpleMediaScanService.scanMedia(
        req.file.buffer,
        req.file.originalname,
        req.file.mimetype
      );

      // 2. Run the enhanced steganography detection for LSB analysis
      console.log("Running specialized LSB steganography detection");
      const stegAnalysis = await enhancedStegDetectionService.detectSteganography(
        req.file.buffer,
        req.file.originalname
      );

      // 3. Combine results for comprehensive analysis
      const analysisResult = {
        ...basicAnalysis,
        isSuspicious: stegAnalysis.hasSteganography || basicAnalysis.isSuspicious,
        confidence: Math.max(stegAnalysis.confidence, basicAnalysis.confidence || 0),
        threatType: stegAnalysis.hasSteganography ? "steganography" : basicAnalysis.threatType,
        scanResults: {
          ...basicAnalysis.scanResults,
          steganography: {
            hasSteganography: stegAnalysis.hasSteganography,
            confidence: stegAnalysis.confidence,
            confidenceLevel: stegAnalysis.confidenceLevel,
            category: stegAnalysis.category,
            details: stegAnalysis.details,
            suspiciousFlags: stegAnalysis.suspiciousFlags,
            analysis: stegAnalysis.analysis
          }
        },
        securityRecommendations: [
          ...(basicAnalysis.securityRecommendations || []),
          ...(stegAnalysis.hasSteganography ? [
            "This image may contain hidden data through steganography",
            "Consider running a more detailed forensic analysis if this image is suspicious",
            "Do not share this image if it comes from an untrusted source"
          ] : [])
        ],
        finalVerdict: stegAnalysis.hasSteganography
          ? `Steganography detected with ${stegAnalysis.confidenceLevel} confidence: ${stegAnalysis.explanation}`
          : basicAnalysis.finalVerdict
      };

      // Map result to expected format
      const scanResult = {
        result: analysisResult.isSuspicious ? "suspicious" : "safe",
        threatType: analysisResult.threatType,
        details: {
          confidence: Math.floor(analysisResult.confidence * 100),
          detectionTime: new Date().toISOString(),
          imageType: req.file.mimetype,
          imageSize: req.file.size,
          explanation: analysisResult.finalVerdict,
          hasSteganography: analysisResult.scanResults.steganography?.hasSteganography || false,
          scanServices: Object.keys(analysisResult.scanResults).filter(
            key => analysisResult.scanResults[key] !== null
          )
        },
        scanDetails: analysisResult.scanResults
      };

      // Store scan result
      const newScan = await storage.createScanResult({
        userId: req.user!.id,
        scanType: "image",
        targetName: req.file.originalname,
        result: scanResult.result,
        threatType: scanResult.threatType,
        details: scanResult.details
      });

      res.status(200).json({
        scanId: newScan.id,
        ...scanResult,
        scansUsed: (req.user!.scansUsed || 0) + 1,
        target: req.file.originalname
      });
    } catch (error) {
      log(`Image scan error: ${error}`, 'routes');
      res.status(500).json({ message: "Failed to scan image" });
    }
  });

  // Audio scan endpoint
  app.post("/api/scan/audio", checkTrialLimit, upload.single('audio'), async (req, res) => {
    try {
      console.log("Audio scan request received:", {
        hasFile: !!req.file,
        contentType: req.headers['content-type'],
        fieldNames: req.body ? Object.keys(req.body) : []
      });

      if (!req.file) {
        return res.status(400).json({ message: "No media file uploaded or invalid file type" });
      }

      console.log("Media file details:", {
        fileName: req.file.originalname,
        fileSize: req.file.size,
        mimeType: req.file.mimetype
      });

      // Check if file is audio
      const isAudio = req.file.mimetype.startsWith('audio/') ||
        req.file.originalname.match(/\.(mp3|wav|ogg|flac|aac)$/i);

      if (!isAudio) {
        return res.status(400).json({
          message: "Uploaded file is not a supported audio format"
        });
      }

      // Increment user's scan count
      await storage.updateUserScans(req.user!.id);

      // Use the simplified media scan service for reliable results
      console.log("Using simplified media scan service for audio analysis");
      const analysisResult = await simpleMediaScanService.scanMedia(
        req.file.buffer,
        req.file.originalname,
        req.file.mimetype
      );

      // Map result to expected format
      const scanResult = {
        result: analysisResult.isSuspicious ? "suspicious" : "safe",
        threatType: analysisResult.threatType,
        mediaType: "audio",
        details: {
          confidence: Math.floor(analysisResult.confidence * 100),
          detectionTime: new Date().toISOString(),
          fileType: req.file.mimetype,
          fileSize: req.file.size,
          explanation: analysisResult.finalVerdict,
          recommendations: analysisResult.securityRecommendations || [],
          scanServices: Object.keys(analysisResult.scanResults).filter(
            key => analysisResult.scanResults[key] !== null
          )
        },
        scanDetails: analysisResult.scanResults
      };

      // Store scan result
      const newScan = await storage.createScanResult({
        userId: req.user!.id,
        scanType: isAudio ? "audio" : "video",
        targetName: req.file.originalname,
        result: scanResult.result,
        threatType: scanResult.threatType,
        details: scanResult.details
      });

      res.status(200).json({
        scanId: newScan.id,
        ...scanResult,
        scansUsed: (req.user!.scansUsed || 0) + 1,
        target: req.file.originalname
      });
    } catch (error) {
      log(`Audio scan error: ${error}`, 'routes');
      res.status(500).json({ message: "Failed to scan audio file" });
    }
  });

  // Video scan endpoint
  app.post("/api/scan/video", checkTrialLimit, upload.single('video'), async (req, res) => {
    try {
      console.log("Video scan request received:", {
        hasFile: !!req.file,
        contentType: req.headers['content-type'],
        fieldNames: req.body ? Object.keys(req.body) : []
      });

      if (!req.file) {
        return res.status(400).json({ message: "No video file uploaded or invalid file type" });
      }

      console.log("Video file details:", {
        fileName: req.file.originalname,
        fileSize: req.file.size,
        mimeType: req.file.mimetype
      });

      // Check if file is video
      const isVideo = req.file.mimetype.startsWith('video/') ||
        req.file.originalname.match(/\.(mp4|mkv|avi|mov|webm|wmv)$/i);

      if (!isVideo) {
        return res.status(400).json({
          message: "Uploaded file is not a supported video format"
        });
      }

      // Increment user's scan count
      await storage.updateUserScans(req.user!.id);

      // Use the simplified media scan service for reliable results
      console.log("Using simplified media scan service for video analysis");
      const analysisResult = await simpleMediaScanService.scanMedia(
        req.file.buffer,
        req.file.originalname,
        req.file.mimetype
      );

      // Map result to expected format
      const scanResult = {
        result: analysisResult.isSuspicious ? "suspicious" : "safe",
        threatType: analysisResult.threatType,
        mediaType: "video",
        details: {
          confidence: Math.floor(analysisResult.confidence * 100),
          detectionTime: new Date().toISOString(),
          fileType: req.file.mimetype,
          fileSize: req.file.size,
          explanation: analysisResult.finalVerdict,
          recommendations: analysisResult.securityRecommendations || [],
          scanServices: Object.keys(analysisResult.scanResults).filter(
            key => analysisResult.scanResults[key] !== null
          )
        },
        scanDetails: analysisResult.scanResults
      };

      // Store scan result
      const newScan = await storage.createScanResult({
        userId: req.user!.id,
        scanType: "video",
        targetName: req.file.originalname,
        result: scanResult.result,
        threatType: scanResult.threatType,
        details: scanResult.details
      });

      res.status(200).json({
        scanId: newScan.id,
        ...scanResult,
        scansUsed: (req.user!.scansUsed || 0) + 1,
        target: req.file.originalname
      });
    } catch (error) {
      log(`Video scan error: ${error}`, 'routes');
      res.status(500).json({ message: "Failed to scan video file" });
    }
  });

  // Get recent scans
  // Security Posture Visualization API
  app.get("/api/security-posture", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      // Get user's scan history
      const scanResults = await storage.getScanResults(req.user!.id, 50);

      // Get system-wide statistics
      const threatStats = await storage.getThreatTypeStats();
      const scanResultStats = await storage.getScanResultStats();

      // Calculate security score (0-100)
      let securityScore = 100;
      const totalScans = scanResults.length;
      const threatsFound = scanResults.filter(scan => scan.result === 'malicious').length;
      const suspiciousFound = scanResults.filter(scan => scan.result === 'suspicious').length;

      if (totalScans > 0) {
        // Malicious content reduces score significantly, suspicious content reduces it less
        securityScore = Math.max(0, 100 - ((threatsFound / totalScans) * 80) - ((suspiciousFound / totalScans) * 30));
      }

      // Generate recommendations based on scan history
      const recommendations = generateSecurityRecommendations(scanResults);

      // Calculate trends over time (last 7 days)
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      const recentScans = scanResults.filter(scan => new Date(scan.createdAt) >= sevenDaysAgo);
      const dailyTrends = calculateDailyTrends(recentScans);

      // Prepare vulnerability distribution
      const vulnerabilityDistribution = scanResults
        .filter(scan => scan.threatType)
        .reduce((acc, scan) => {
          const type = scan.threatType || 'unknown';
          acc[type] = (acc[type] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

      res.json({
        securityScore: Math.round(securityScore),
        scanSummary: {
          total: totalScans,
          clean: scanResults.filter(scan => scan.result === 'clean' || scan.result === 'safe').length,
          suspicious: suspiciousFound,
          malicious: threatsFound
        },
        vulnerabilityDistribution,
        threatStats,
        scanResultStats,
        recommendations,
        dailyTrends,
        lastUpdated: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error generating security posture:', error);
      res.status(500).json({ error: 'Failed to generate security posture' });
    }
  });

  // Helper function to generate security recommendations
  function generateSecurityRecommendations(scanResults: ScanResult[]): string[] {
    const recommendations: string[] = [];

    // Default recommendations
    recommendations.push('Enable automatic scanning for all downloaded files');
    recommendations.push('Keep your operating system and applications updated');

    // Check for URL-based threats
    const urlScans = scanResults.filter(scan => scan.scanType === 'url');
    const maliciousUrls = urlScans.filter(scan => scan.result === 'malicious');

    if (maliciousUrls.length > 0) {
      recommendations.push('Be cautious when clicking on links in emails or messages');
      recommendations.push('Use a secure web browser with phishing protection');
    }

    // Check for file-based threats
    const fileScans = scanResults.filter(scan =>
      scan.scanType === 'file' || scan.scanType === 'apk');
    const maliciousFiles = fileScans.filter(scan => scan.result === 'malicious');

    if (maliciousFiles.length > 0) {
      recommendations.push('Scan all downloaded files before opening them');
      recommendations.push('Be wary of downloading software from untrusted sources');
    }

    // Check for steganography threats
    const mediaScans = scanResults.filter(scan =>
      ['image', 'audio', 'video'].includes(scan.scanType));
    const suspiciousMedia = mediaScans.filter(scan =>
      scan.result === 'suspicious' || scan.result === 'malicious');

    if (suspiciousMedia.length > 0) {
      recommendations.push('Be cautious of media files shared through messaging apps');
      recommendations.push('Enable automatic scanning for media files in WhatsApp and Telegram');
    }

    return recommendations;
  }

  // Helper function to calculate daily trends
  function calculateDailyTrends(scanResults: ScanResult[]): Record<string, { date: string, count: number }[]> {
    const days: Record<string, Date> = {};
    const today = new Date();

    // Initialize the last 7 days
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      date.setHours(0, 0, 0, 0);
      const dateString = date.toISOString().split('T')[0];
      days[dateString] = date;
    }

    // Initialize trends for different scan results
    const trends: Record<string, { date: string, count: number }[]> = {
      clean: Object.keys(days).map(date => ({ date, count: 0 })),
      suspicious: Object.keys(days).map(date => ({ date, count: 0 })),
      malicious: Object.keys(days).map(date => ({ date, count: 0 }))
    };

    // Count scans for each day and result type
    scanResults.forEach(scan => {
      const scanDate = new Date(scan.createdAt);
      scanDate.setHours(0, 0, 0, 0);
      const dateString = scanDate.toISOString().split('T')[0];

      // Convert 'safe' to 'clean' for consistency
      let result = scan.result;
      if (result === 'safe') result = 'clean';

      if (days[dateString] && trends[result]) {
        const index = trends[result].findIndex(item => item.date === dateString);
        if (index !== -1) {
          trends[result][index].count++;
        }
      }
    });

    return trends;
  }

  app.get("/api/scan/history", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const scanHistory = await storage.getScanResults(req.user!.id, limit);

      res.status(200).json(scanHistory);
    } catch (error) {
      log(`Scan history error: ${error}`, 'routes');
      res.status(500).json({ message: "Failed to fetch scan history" });
    }
  });

  // Generate license key endpoint
  app.post("/api/license/generate", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { tier } = req.body;

      if (!tier || !['individual', 'small', 'enterprise'].includes(tier)) {
        return res.status(400).json({ message: "Invalid license tier" });
      }

      // Set max activations based on tier
      let maxActivations = 1; // individual
      if (tier === 'small') maxActivations = 5;
      if (tier === 'enterprise') maxActivations = 9999; // unlimited

      const licenseKey = await storage.generateLicenseKey(tier, maxActivations);

      res.status(201).json({ licenseKey, tier, maxActivations });
    } catch (error) {
      log(`License generation error: ${error}`, 'routes');
      res.status(500).json({ message: "Failed to generate license key" });
    }
  });

  // Admin API Routes

  // Get all scan results (for admin dashboard)
  app.get("/api/admin/scans", requireAdmin, async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const offset = req.query.offset ? parseInt(req.query.offset as string) : 0;

      const result = await storage.getAllScanResults(limit, offset);
      const totalCount = await storage.getScanResultsCount();

      res.status(200).json({
        scans: result,
        pagination: {
          total: totalCount,
          limit,
          offset,
          hasMore: offset + result.length < totalCount
        }
      });
    } catch (error) {
      log(`Admin scan fetch error: ${error}`, 'routes');
      res.status(500).json({ message: "Failed to fetch scan results" });
    }
  });

  // Get scan statistics grouped by result type
  app.get("/api/admin/stats/results", requireAdmin, async (req, res) => {
    try {
      const stats = await storage.getScanResultStats();
      res.status(200).json(stats);
    } catch (error) {
      log(`Admin stats error: ${error}`, 'routes');
      res.status(500).json({ message: "Failed to fetch scan statistics" });
    }
  });

  // Get scan statistics grouped by threat type
  app.get("/api/admin/stats/threats", requireAdmin, async (req, res) => {
    try {
      const stats = await storage.getThreatTypeStats();
      res.status(200).json(stats);
    } catch (error) {
      log(`Admin threat stats error: ${error}`, 'routes');
      res.status(500).json({ message: "Failed to fetch threat statistics" });
    }
  });

  // Get user statistics
  app.get("/api/admin/stats/users", requireAdmin, async (req, res) => {
    try {
      const stats = await storage.getUserStats();
      res.status(200).json(stats);
    } catch (error) {
      log(`Admin user stats error: ${error}`, 'routes');
      res.status(500).json({ message: "Failed to fetch user statistics" });
    }
  });

  // Get all users
  app.get("/api/admin/users", requireAdmin, async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const offset = req.query.offset ? parseInt(req.query.offset as string) : 0;

      const users = await storage.getAllUsers(limit, offset);
      const totalCount = await storage.getUserCount();

      res.status(200).json({
        users,
        pagination: {
          total: totalCount,
          limit,
          offset,
          hasMore: offset + users.length < totalCount
        }
      });
    } catch (error) {
      log(`Admin user fetch error: ${error}`, 'routes');
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  // Update user role/subscription
  app.patch("/api/admin/users/:userId", requireAdmin, async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const { role, subscriptionTier, isActive } = req.body;

      if (isNaN(userId)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }

      // Update the user with the provided fields
      const updatedUser = await storage.updateUser(userId, {
        ...(role !== undefined && { role }),
        ...(subscriptionTier !== undefined && { subscriptionTier }),
        ...(isActive !== undefined && { isActive }),
      });

      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }

      res.status(200).json(updatedUser);
    } catch (error) {
      log(`Admin user update error: ${error}`, 'routes');
      res.status(500).json({ message: "Failed to update user" });
    }
  });

  // ----- URL Interception API Endpoints -----

  // Get URL interception setup instructions for a platform
  app.get("/api/url-interceptor/setup/:platform", (req, res) => {
    try {
      const platform = req.params.platform as Platform;
      const interceptor = new UrlInterceptor(platform as any as Platform);
      const instructions = interceptor.getSetupInstructions();

      res.status(200).json({
        platform,
        instructions,
        success: true
      });
    } catch (error) {
      log(`URL interceptor setup instructions error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to get URL interceptor setup instructions",
        success: false
      });
    }
  });

  // Get email client URL interception setup instructions
  app.get("/api/url-interceptor/email-setup/:emailClient", (req, res) => {
    try {
      const emailClient = req.params.emailClient;
      const instructions = urlInterceptor.getEmailClientInstructions(emailClient);

      res.status(200).json({
        emailClient,
        instructions,
        success: true
      });
    } catch (error) {
      log(`Email URL interceptor setup instructions error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to get email URL interceptor setup instructions",
        success: false
      });
    }
  });

  // Process an email attachment for security threats
  app.post("/api/email/intercept-attachment", checkTrialLimit, multer({ dest: 'temp_uploads/' }).single('file'), async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      if (!req.file) {
        return res.status(400).json({
          message: "No file uploaded",
          success: false
        });
      }

      const { emailSender, emailSubject, emailClient } = req.body;

      if (!emailSender || !emailSubject || !emailClient) {
        return res.status(400).json({
          message: "Missing email information (sender, subject, or client)",
          success: false
        });
      }

      // Increment user's scan count
      await storage.updateUserScans(req.user!.id);

      // Read the file from the temporary upload location
      const fileData = await fs.readFile(req.file.path);
      const fileName = req.file.originalname;
      const mimeType = req.file.mimetype;

      // Process the email attachment using the specialized method
      const interception = await mediaInterceptor.interceptEmailAttachment(
        fileData,
        fileName,
        mimeType,
        req.user!.id,
        {
          sender: emailSender,
          subject: emailSubject,
          emailClient: emailClient
        }
      );

      // Scan the intercepted media
      const scannedInterception = await mediaInterceptor.scanMedia(interception.id);

      // Clean up the temporary file
      try {
        await fs.unlink(req.file.path);
      } catch (error) {
        // Ignore errors cleaning up temp files
      }

      // Save scan result
      await storage.createScanResult({
        userId: req.user!.id,
        scanType: 'email_attachment',
        targetName: fileName,
        result: scannedInterception.isMalicious ? 'malicious' : 'safe',
        threatType: scannedInterception.threatType || null,
        details: {
          ...scannedInterception,
          emailInfo: {
            sender: emailSender,
            subject: emailSubject,
            emailClient: emailClient
          }
        } as any
      });

      return res.status(200).json({
        interceptionId: interception.id,
        fileName,
        fileSize: interception.fileSize,
        mimeType,
        mediaType: interception.mediaType,
        status: scannedInterception.status,
        isMalicious: scannedInterception.isMalicious,
        threatType: scannedInterception.threatType,
        success: true
      });
    } catch (error) {
      log(`Email attachment interception error: ${error}`, 'routes');

      // Clean up the temporary file if exists
      if (req.file) {
        try {
          await fs.unlink(req.file.path);
        } catch (err) {
          // Ignore cleanup errors
        }
      }

      return res.status(500).json({
        message: "Failed to process email attachment",
        success: false
      });
    }
  });

  // Process a URL from an email client
  app.post("/api/url-interceptor/email-process", checkTrialLimit, async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { url, emailClient, emailSender, emailSubject } = req.body;

      if (!url) {
        return res.status(400).json({
          message: "URL is required",
          success: false
        });
      }

      // Increment user's scan count
      await storage.updateUserScans(req.user!.id);

      // Process the URL through the interceptor
      const interceptResult = await urlInterceptor.processInterceptedUrl(url, emailClient as MessagingApp);

      // Then scan it for threats
      const analysisResult = await urlAnalysisService.analyzeUrl(url);

      // Add email-specific analysis
      // For example, check if sender domain matches URL domain
      let senderDomain = '';
      let domainMismatch = false;
      let urlDomain = '';

      try {
        urlDomain = new URL(url).hostname;
        senderDomain = emailSender?.split('@')[1] || '';
        domainMismatch = !!(senderDomain && urlDomain.indexOf(senderDomain) === -1);
      } catch (error) {
        log(`Error parsing URL or email: ${error}`, 'routes');
      }

      // Combine results with email-specific info
      const scanResult = {
        result: analysisResult.isMalicious ? "malicious" : "safe",
        threatType: analysisResult.threatType,
        interceptedFrom: {
          platform: 'email',
          app: emailClient || 'unknown'
        },
        emailInfo: {
          sender: emailSender,
          subject: emailSubject,
          senderDomain,
          urlDomain,
          domainMismatch,
          isSuspicious: domainMismatch || analysisResult.isMalicious
        },
        details: {
          ...analysisResult,
          ...interceptResult
        },
        success: true
      };

      // Save scan result
      await storage.createScanResult({
        userId: req.user!.id,
        scanType: 'email_url',
        targetName: url,
        result: scanResult.result,
        threatType: scanResult.threatType || null,
        details: scanResult
      });

      return res.status(200).json(scanResult);
    } catch (error) {
      gdprLogger.error(`Email URL interception error: ${error}`, 'routes', req.user?.id, {
        action: 'email_url_scan',
        maskedInput: gdprLogger.maskUrl(req.body.url || '')
      });

      return res.status(500).json({
        message: "Failed to process URL from email",
        success: false
      });
    }
  });

  // Process an intercepted URL from any platform/app
  app.post("/api/url-interceptor/process", checkTrialLimit, async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { url, platform, sourceApp } = req.body;

      if (!url) {
        return res.status(400).json({
          message: "URL is required",
          success: false
        });
      }

      // Increment user's scan count
      await storage.updateUserScans(req.user!.id);

      // Initialize URL interceptor with platform info
      const interceptor = new UrlInterceptor(platform as any as Platform);

      // Process the URL through the interceptor
      const interceptResult = await interceptor.processInterceptedUrl(url, sourceApp);

      // Then scan it for threats
      const analysisResult = await urlAnalysisService.analyzeUrl(url);

      // Combine results
      const scanResult = {
        result: analysisResult.isMalicious ? "malicious" : "safe",
        threatType: analysisResult.threatType,
        interceptedFrom: {
          platform: platform || 'unknown',
          app: sourceApp || 'unknown'
        },
        details: {
          confidence: Math.floor(analysisResult.confidence * 100),
          detectionTime: new Date().toISOString(),
          explanation: analysisResult.finalVerdict,
          scanServices: Object.keys(analysisResult.scanResults).filter(
            key => (analysisResult.scanResults as any)[key] !== null
          )
        },
        scanDetails: analysisResult.scanResults
      };

      // Store scan result
      const newScan = await storage.createScanResult({
        userId: req.user!.id,
        scanType: "intercepted_url",
        targetName: url,
        result: scanResult.result,
        threatType: scanResult.threatType,
        details: {
          ...scanResult.details,
          interceptedFrom: scanResult.interceptedFrom
        }
      });

      res.status(200).json({
        scanId: newScan.id,
        ...scanResult,
        scansUsed: (req.user!.scansUsed || 0) + 1,
        target: url,
        success: true
      });
    } catch (error) {
      log(`URL interception processing error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to process intercepted URL",
        success: false
      });
    }
  });

  // ----- Secure Download API Endpoints -----

  // Initialize a secure download
  app.post("/api/secure-download/init", checkTrialLimit, async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { url, fileName, fileType } = req.body;

      if (!url || !fileName || !fileType) {
        return res.status(400).json({
          message: "URL, fileName, and fileType are required",
          success: false
        });
      }

      // Increment user's scan count
      await storage.updateUserScans(req.user!.id);

      // Get client IP for GDPR compliance
      const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

      // Initialize download
      const download = await secureDownloadManager.initDownload(
        req.user!.id,
        url,
        fileName,
        fileType,
        ipAddress as string
      );

      res.status(200).json({
        downloadId: download.id,
        fileName: download.fileName,
        fileType: download.fileType,
        state: download.state,
        createdAt: download.createdAt,
        expiresAt: download.expiresAt,
        success: true
      });
    } catch (error) {
      log(`Secure download init error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to initialize secure download",
        success: false
      });
    }
  });

  // Process (download and scan) a secure download
  app.post("/api/secure-download/process/:downloadId", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { downloadId } = req.params;

      // Check if the download exists and belongs to the user
      const existingDownload = secureDownloadManager.getDownload(downloadId);
      if (!existingDownload) {
        return res.status(404).json({
          message: "Download not found",
          success: false
        });
      }

      if (existingDownload.userId !== req.user!.id) {
        return res.status(403).json({
          message: "You don't have permission to access this download",
          success: false
        });
      }

      // Process the download (fetch, scan, etc.)
      const download = await secureDownloadManager.processDownload(downloadId);

      res.status(200).json({
        downloadId: download.id,
        fileName: download.fileName,
        fileType: download.fileType,
        fileSize: download.fileSize,
        state: download.state,
        isSafe: download.state === 'verified_safe',
        isMalicious: ['verified_malicious', 'deleted'].includes(download.state),
        threatType: download.threatType,
        createdAt: download.createdAt,
        expiresAt: download.expiresAt,
        success: true
      });
    } catch (error) {
      log(`Secure download process error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to process secure download",
        success: false
      });
    }
  });

  // Get a secure download
  app.get("/api/secure-download/:downloadId", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { downloadId } = req.params;

      // Get download
      const download = secureDownloadManager.getDownload(downloadId);
      if (!download) {
        return res.status(404).json({
          message: "Download not found",
          success: false
        });
      }

      // Check if the download belongs to the user
      if (download.userId !== req.user!.id) {
        return res.status(403).json({
          message: "You don't have permission to access this download",
          success: false
        });
      }

      // Get client IP for GDPR compliance
      const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

      // Update access stats
      secureDownloadManager.accessDownload(downloadId, ipAddress as string);

      res.status(200).json({
        download: {
          id: download.id,
          fileName: download.fileName,
          fileType: download.fileType,
          fileSize: download.fileSize,
          state: download.state,
          isSafe: download.state === 'verified_safe',
          isMalicious: ['verified_malicious', 'deleted'].includes(download.state),
          threatType: download.threatType,
          createdAt: download.createdAt,
          expiresAt: download.expiresAt,
          accessCount: download.accessCount,
          lastAccessed: download.lastAccessed
        },
        success: true
      });
    } catch (error) {
      log(`Secure download get error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to get secure download",
        success: false
      });
    }
  });

  // Download a secure file (if safe)
  app.get("/api/secure-download/:downloadId/file", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { downloadId } = req.params;

      // Get download
      const download = secureDownloadManager.getDownload(downloadId);
      if (!download) {
        return res.status(404).json({
          message: "Download not found",
          success: false
        });
      }

      // Check if the download belongs to the user
      if (download.userId !== req.user!.id) {
        return res.status(403).json({
          message: "You don't have permission to access this download",
          success: false
        });
      }

      // Check if the download is safe
      if (download.state !== 'verified_safe') {
        return res.status(403).json({
          message: "Download is not safe to access",
          state: download.state,
          success: false
        });
      }

      // Get client IP for GDPR compliance
      const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

      // Update access stats
      secureDownloadManager.accessDownload(downloadId, ipAddress as string);

      // Create file stream
      const fileStream = secureDownloadManager.getDownloadStream(downloadId);
      if (!fileStream) {
        return res.status(500).json({
          message: "Failed to create download stream",
          success: false
        });
      }

      // Set headers
      res.setHeader('Content-Type', download.fileType);
      res.setHeader('Content-Disposition', `attachment; filename="${download.fileName}"`);

      // Add GDPR required headers
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('X-Frame-Options', 'DENY');
      res.setHeader('X-XSS-Protection', '1; mode=block');

      // Stream the file
      fileStream.pipe(res);

    } catch (error) {
      log(`Secure download file error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to download file",
        success: false
      });
    }
  });

  // Delete a secure download
  app.delete("/api/secure-download/:downloadId", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { downloadId } = req.params;

      // Get download
      const download = secureDownloadManager.getDownload(downloadId);
      if (!download) {
        return res.status(404).json({
          message: "Download not found",
          success: false
        });
      }

      // Check if the download belongs to the user
      if (download.userId !== req.user!.id) {
        return res.status(403).json({
          message: "You don't have permission to delete this download",
          success: false
        });
      }

      // Delete the download
      const deleted = await secureDownloadManager.deleteDownload(downloadId);

      if (deleted) {
        res.status(200).json({
          message: "Download deleted successfully",
          success: true
        });
      } else {
        res.status(500).json({
          message: "Failed to delete download",
          success: false
        });
      }
    } catch (error) {
      log(`Secure download delete error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to delete download",
        success: false
      });
    }
  });

  // List all secure downloads for a user
  app.get("/api/secure-downloads", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      // Get all downloads for the user
      const downloads = secureDownloadManager.getUserDownloads(req.user!.id);

      // Format downloads for response
      const formattedDownloads = downloads.map(download => ({
        id: download.id,
        fileName: download.fileName,
        fileType: download.fileType,
        fileSize: download.fileSize,
        state: download.state,
        isSafe: download.state === 'verified_safe',
        isMalicious: ['verified_malicious', 'deleted'].includes(download.state),
        threatType: download.threatType,
        createdAt: download.createdAt,
        expiresAt: download.expiresAt,
        accessCount: download.accessCount,
        lastAccessed: download.lastAccessed
      }));

      res.status(200).json({
        downloads: formattedDownloads,
        success: true
      });
    } catch (error) {
      log(`Secure downloads list error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to list secure downloads",
        success: false
      });
    }
  });

  // ----- Voucher System API Endpoints (for Desktop Version) -----

  // Get voucher information (validate without redeeming)
  app.get("/api/voucher/:code", async (req, res) => {
    try {
      const { code } = req.params;

      if (!code) {
        return res.status(400).json({
          message: "Voucher code is required",
          success: false
        });
      }

      const validation = voucherManager.validateVoucher(code);

      res.status(200).json({
        valid: validation.valid,
        message: validation.message,
        voucherType: validation.voucher?.type,
        success: true
      });
    } catch (error) {
      log(`Voucher validation error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to validate voucher code",
        success: false
      });
    }
  });

  // Redeem a voucher
  app.post("/api/voucher/redeem", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { code, deviceName, deviceOS } = req.body;

      if (!code) {
        return res.status(400).json({
          message: "Voucher code is required",
          success: false
        });
      }

      const deviceInfo = deviceName && deviceOS
        ? { name: deviceName, os: deviceOS }
        : undefined;

      const redemption = await voucherManager.redeemVoucher(
        code,
        req.user!.id,
        deviceInfo
      );

      if (!redemption.success) {
        return res.status(400).json({
          message: redemption.message,
          success: false
        });
      }

      res.status(200).json({
        message: redemption.message,
        licenseKey: redemption.licenseKey,
        voucherType: redemption.voucher?.type,
        expiresAt: redemption.voucher?.expiresAt,
        devices: redemption.voucher?.devices,
        devicesUsed: redemption.voucher?.devicesUsed,
        success: true
      });
    } catch (error) {
      log(`Voucher redemption error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to redeem voucher",
        success: false
      });
    }
  });

  // Add device to a family license
  app.post("/api/voucher/add-device", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { licenseKey, deviceName, deviceOS } = req.body;

      if (!licenseKey || !deviceName || !deviceOS) {
        return res.status(400).json({
          message: "License key, device name, and device OS are required",
          success: false
        });
      }

      const result = await voucherManager.addDeviceToFamilyVoucher(
        licenseKey,
        req.user!.id,
        { name: deviceName, os: deviceOS }
      );

      if (!result.success) {
        return res.status(400).json({
          message: result.message,
          success: false
        });
      }

      res.status(200).json({
        message: result.message,
        devicesUsed: result.voucher?.devicesUsed,
        devicesTotal: result.voucher?.devices,
        success: true
      });
    } catch (error) {
      log(`Add device to voucher error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to add device to license",
        success: false
      });
    }
  });

  // Verify a license key
  app.post("/api/voucher/verify", async (req, res) => {
    try {
      const { licenseKey, deviceName, deviceOS } = req.body;

      if (!licenseKey) {
        return res.status(400).json({
          message: "License key is required",
          success: false
        });
      }

      const deviceInfo = deviceName && deviceOS
        ? { name: deviceName, os: deviceOS }
        : undefined;

      const verification = await voucherManager.verifyLicenseKey(licenseKey, deviceInfo);

      res.status(200).json({
        valid: verification.valid,
        message: verification.message,
        licenseType: verification.type,
        expiresAt: verification.expiresAt,
        status: verification.status,
        success: true
      });
    } catch (error) {
      log(`License verification error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to verify license key",
        success: false
      });
    }
  });

  // Get user vouchers
  app.get("/api/vouchers", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const vouchers = voucherManager.getUserVouchers(req.user!.id);

      // Format vouchers to exclude sensitive info
      const formattedVouchers = vouchers.map(v => ({
        code: v.code,
        licenseKey: v.licenseKey,
        type: v.type,
        status: v.status,
        createdAt: v.createdAt,
        expiresAt: v.expiresAt,
        redeemedAt: v.redeemedAt,
        devices: v.devices,
        devicesUsed: v.devicesUsed,
        deviceList: v.metadata?.devices
      }));

      res.status(200).json({
        vouchers: formattedVouchers,
        success: true
      });
    } catch (error) {
      log(`Get user vouchers error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to get user vouchers",
        success: false
      });
    }
  });

  // Admin: Generate vouchers
  app.post("/api/admin/vouchers/generate", requireAdmin, async (req, res) => {
    try {
      const { count, type, expiresInDays, retailerId } = req.body;

      if (!count || !type) {
        return res.status(400).json({
          message: "Count and type are required",
          success: false
        });
      }

      // Convert string type to enum
      let voucherType: VoucherType;
      switch (type) {
        case 'premium':
          voucherType = VoucherType.PREMIUM;
          break;
        case 'enterprise':
          voucherType = VoucherType.ENTERPRISE;
          break;
        case 'family':
          voucherType = VoucherType.FAMILY;
          break;
        default:
          voucherType = VoucherType.STANDARD;
      }

      const vouchers = voucherManager.generateVoucherBatch(
        count,
        voucherType,
        expiresInDays || 365,
        retailerId
      );

      // Format vouchers for response
      const formattedVouchers = vouchers.map(v => ({
        id: v.id,
        code: v.code,
        type: v.type,
        status: v.status,
        expiresAt: v.expiresAt,
        batchId: v.batchId
      }));

      res.status(200).json({
        message: `Generated ${count} vouchers successfully`,
        vouchers: formattedVouchers,
        batchId: vouchers[0]?.batchId,
        success: true
      });
    } catch (error) {
      log(`Generate vouchers error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to generate vouchers",
        success: false
      });
    }
  });

  // Admin: Get voucher batch
  app.get("/api/admin/vouchers/batch/:batchId", requireAdmin, async (req, res) => {
    try {
      const { batchId } = req.params;

      if (!batchId) {
        return res.status(400).json({
          message: "Batch ID is required",
          success: false
        });
      }

      const vouchers = voucherManager.getVouchersByBatch(batchId);
      const summary = voucherManager.getVoucherBatchSummary(batchId);

      // Format vouchers for response
      const formattedVouchers = vouchers.map(v => ({
        id: v.id,
        code: v.code,
        type: v.type,
        status: v.status,
        userId: v.userId,
        createdAt: v.createdAt,
        expiresAt: v.expiresAt,
        redeemedAt: v.redeemedAt
      }));

      res.status(200).json({
        batchId,
        summary,
        vouchers: formattedVouchers,
        success: true
      });
    } catch (error) {
      log(`Get voucher batch error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to get voucher batch",
        success: false
      });
    }
  });

  // Admin: Export voucher batch for retail
  app.get("/api/admin/vouchers/export/:batchId", requireAdmin, async (req, res) => {
    try {
      const { batchId } = req.params;

      if (!batchId) {
        return res.status(400).json({
          message: "Batch ID is required",
          success: false
        });
      }

      const exportData = voucherManager.exportVoucherBatch(batchId);

      res.status(200).json({
        ...exportData,
        success: true
      });
    } catch (error) {
      log(`Export voucher batch error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to export voucher batch",
        success: false
      });
    }
  });

  // Admin: Revoke a voucher
  app.post("/api/admin/vouchers/revoke/:id", requireAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const { reason } = req.body;

      if (!id) {
        return res.status(400).json({
          message: "Voucher ID is required",
          success: false
        });
      }

      const result = voucherManager.revokeVoucher(id, reason);

      if (!result) {
        return res.status(404).json({
          message: "Voucher not found",
          success: false
        });
      }

      res.status(200).json({
        message: "Voucher revoked successfully",
        success: true
      });
    } catch (error) {
      log(`Revoke voucher error: ${error}`, 'routes');
      res.status(500).json({
        message: "Failed to revoke voucher",
        success: false
      });
    }
  });

  // GDPR-compliant data deletion endpoints
  // Endpoint to delete user's scan history (right to be forgotten)
  app.delete("/api/user/data/scans", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const userId = req.user!.id;

      // Log the GDPR data deletion request
      gdprLogger.info(
        "GDPR data deletion request: scan history",
        "gdprDeletion",
        userId
      );

      // Delete scan results from database
      const success = await storage.deleteScanResults(userId);

      // Delete logs for this user as well
      const deletedLogCount = await gdprLogger.deleteUserLogs(userId);

      // Delete media interceptions
      const userInterceptions = mediaInterceptor.getUserInterceptions(userId);
      for (const interception of userInterceptions) {
        await mediaInterceptor.deleteMedia(interception.id);
      }

      // Delete secure downloads
      await secureDownloadManager.deleteUserDownloads(userId);

      gdprLogger.info(
        "GDPR data deletion completed: scan history",
        "gdprDeletion",
        userId,
        {
          success,
          deletedLogCount,
          deletedInterceptions: userInterceptions.length
        }
      );

      res.status(200).json({
        message: "Your scan history has been deleted",
        success
      });
    } catch (error) {
      gdprLogger.error(
        `GDPR data deletion error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        "gdprDeletion",
        req.user?.id
      );

      res.status(500).json({
        message: "Failed to delete scan history",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Endpoint to delete entire user account (complete right to be forgotten)
  app.delete("/api/user", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const userId = req.user!.id;

      // Log the GDPR account deletion request
      gdprLogger.info(
        "GDPR account deletion request",
        "gdprDeletion",
        userId
      );

      // First delete all scan history
      await storage.deleteScanResults(userId);

      // Delete logs for this user
      const deletedLogCount = await gdprLogger.deleteUserLogs(userId);

      // Delete media interceptions
      const userInterceptions = mediaInterceptor.getUserInterceptions(userId);
      for (const interception of userInterceptions) {
        await mediaInterceptor.deleteMedia(interception.id);
      }

      // Delete secure downloads
      await secureDownloadManager.deleteUserDownloads(userId);

      // Finally delete the user account
      const success = await storage.deleteUser(userId);

      gdprLogger.info(
        "GDPR account deletion completed",
        "gdprDeletion",
        userId,
        {
          success,
          deletedLogCount,
          deletedInterceptions: userInterceptions.length
        }
      );

      // Destroy the session
      req.logout((err) => {
        if (err) {
          gdprLogger.error(
            `Error during logout after account deletion: ${err.message}`,
            "gdprDeletion",
            userId
          );
        }

        res.status(200).json({
          message: "Your account has been permanently deleted",
          success
        });
      });
    } catch (error) {
      gdprLogger.error(
        `GDPR account deletion error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        "gdprDeletion",
        req.user?.id
      );

      res.status(500).json({
        message: "Failed to delete account",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Media interceptor endpoints
  // Get media interceptor setup instructions
  app.get("/api/media-interceptor/setup/:platform", (req, res) => {
    const platform = req.params.platform as Platform;
    const instructions = mediaInterceptor.getSetupInstructions();

    res.status(200).json({
      platform,
      instructions,
      success: true
    });
  });

  // Intercept and scan media file
  app.post("/api/media-interceptor/process", checkTrialLimit, upload.single('media'), async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      if (!req.file) {
        return res.status(400).json({ message: "No media file uploaded" });
      }

      const sourceApp = (req.body.sourceApp || 'unknown') as any;

      // Increment user's scan count
      await storage.updateUserScans(req.user!.id);

      // Process the media through the interceptor
      const interception = await mediaInterceptor.processMedia(
        req.file.buffer,
        req.file.originalname,
        req.file.mimetype,
        req.user!.id,
        sourceApp,
        false // Don't auto-release
      );

      // Return the interception result
      res.status(200).json({
        interceptionId: interception.id,
        fileName: interception.fileName,
        mediaType: interception.mediaType,
        status: interception.status,
        isMalicious: interception.isMalicious,
        threatType: interception.threatType,
        scanResults: interception.scanResults,
        scansUsed: (req.user!.scansUsed || 0) + 1
      });
    } catch (error) {
      gdprLogger.error(
        `Media interception error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        "mediaInterceptor",
        req.user?.id
      );

      res.status(500).json({
        message: "Failed to process media",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Get interception status
  app.get("/api/media-interceptor/:id", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const interceptionId = req.params.id;
      const interception = mediaInterceptor.getInterception(interceptionId);

      if (!interception) {
        return res.status(404).json({ message: "Interception not found" });
      }

      // Check if this interception belongs to the requesting user
      if (interception.userId !== req.user!.id) {
        return res.status(403).json({ message: "Access denied" });
      }

      res.status(200).json({
        interceptionId: interception.id,
        fileName: interception.fileName,
        mediaType: interception.mediaType,
        status: interception.status,
        isMalicious: interception.isMalicious,
        threatType: interception.threatType,
        scanResults: interception.scanResults
      });
    } catch (error) {
      res.status(500).json({
        message: "Failed to get interception status",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Release safe media to device
  app.post("/api/media-interceptor/:id/release", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const interceptionId = req.params.id;
      const interception = mediaInterceptor.getInterception(interceptionId);

      if (!interception) {
        return res.status(404).json({ message: "Interception not found" });
      }

      // Check if this interception belongs to the requesting user
      if (interception.userId !== req.user!.id) {
        return res.status(403).json({ message: "Access denied" });
      }

      // Check if the media is safe
      if (interception.status !== 'verified_safe') {
        return res.status(403).json({
          message: "Cannot release media that is not verified as safe",
          status: interception.status
        });
      }

      // Release the media
      const destinationPath = req.body.destinationPath;
      const releasedInterception = await mediaInterceptor.releaseMedia(interceptionId, destinationPath);

      res.status(200).json({
        interceptionId: releasedInterception.id,
        fileName: releasedInterception.fileName,
        status: releasedInterception.status,
        releasedAt: releasedInterception.releasedAt,
        success: true,
        message: "Media file released to device"
      });
    } catch (error) {
      gdprLogger.error(
        `Media release error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        "mediaInterceptor",
        req.user?.id
      );

      res.status(500).json({
        message: "Failed to release media to device",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Delete media interception
  app.delete("/api/media-interceptor/:id", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const interceptionId = req.params.id;
      const interception = mediaInterceptor.getInterception(interceptionId);

      if (!interception) {
        return res.status(404).json({ message: "Interception not found" });
      }

      // Check if this interception belongs to the requesting user
      if (interception.userId !== req.user!.id) {
        return res.status(403).json({ message: "Access denied" });
      }

      // Delete the media
      const deletedInterception = await mediaInterceptor.deleteMedia(interceptionId);

      res.status(200).json({
        interceptionId: deletedInterception.id,
        fileName: deletedInterception.fileName,
        status: deletedInterception.status,
        deletedAt: deletedInterception.deletedAt,
        success: true,
        message: "Media file deleted"
      });
    } catch (error) {
      gdprLogger.error(
        `Media deletion error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        "mediaInterceptor",
        req.user?.id
      );

      res.status(500).json({
        message: "Failed to delete media",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Get all user's media interceptions
  app.get("/api/media-interceptor", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const interceptions = mediaInterceptor.getUserInterceptions(req.user!.id);

      // Map to public response format
      const interceptionList = interceptions.map(interception => ({
        interceptionId: interception.id,
        fileName: interception.fileName,
        mediaType: interception.mediaType,
        status: interception.status,
        isMalicious: interception.isMalicious,
        threatType: interception.threatType,
        interceptedAt: interception.interceptedAt,
        releasedAt: interception.releasedAt,
        fileSize: interception.fileSize
      }));

      res.status(200).json({
        interceptions: interceptionList,
        count: interceptionList.length
      });
    } catch (error) {
      gdprLogger.error(
        `Get user interceptions error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        "mediaInterceptor",
        req.user?.id
      );

      res.status(500).json({
        message: "Failed to get media interceptions",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Endpoint to initiate secure download
  app.post("/api/secure-download", checkTrialLimit, async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { url, fileName } = req.body;

      if (!url) {
        return res.status(400).json({ message: "URL is required" });
      }

      // Determine filename if not provided
      const finalFileName = fileName || path.basename(new URL(url).pathname) || 'download';

      // Get client IP for GDPR compliance
      const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';

      // Create a download request
      const download = await secureDownloadManager.initDownload(
        req.user!.id,
        url,
        finalFileName,
        '', // fileType inferred from extension
        ipAddress as string
      );

      // Increment user's scan count
      await storage.updateUserScans(req.user!.id);

      // Start processing the download (asynchronously)
      secureDownloadManager.processDownload(download.id).catch((error) => {
        gdprLogger.error(
          `Secure download processing error: ${error instanceof Error ? error.message : 'Unknown error'}`,
          "secureDownload",
          req.user!.id,
          { downloadId: download.id, url }
        );
      });

      // Return the download ID for status checking
      res.status(200).json({
        downloadId: download.id,
        fileName: download.fileName,
        status: download.state,
        message: "Download request created and processing started",
        scansUsed: (req.user!.scansUsed || 0) + 1
      });
    } catch (error) {
      gdprLogger.error(
        `Secure download request error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        "secureDownload",
        req.user?.id
      );

      res.status(500).json({
        message: "Failed to create secure download",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Endpoint to check download status
  app.get("/api/secure-download/:id", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const downloadId = req.params.id;
      const downloadDetails = secureDownloadManager.getDownloadDetails(downloadId);

      if (!downloadDetails) {
        return res.status(404).json({ message: "Download not found" });
      }

      // Check if this download belongs to the requesting user
      const download = secureDownloadManager.getDownload(downloadId);
      if (download?.userId !== req.user!.id) {
        return res.status(403).json({ message: "Access denied" });
      }

      res.status(200).json({
        ...downloadDetails,
        status: downloadDetails?.state,
        isMalicious: downloadDetails?.state === 'verified_malicious'
      });
    } catch (error) {
      res.status(500).json({
        message: "Failed to get download status",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Endpoint to download a verified safe file
  app.get("/api/secure-download/:id/file", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const downloadId = req.params.id;

      // Check if download exists and belongs to user
      const download = secureDownloadManager.getDownload(downloadId);
      if (!download) {
        return res.status(404).json({ message: "Download not found" });
      }

      if (download.userId !== req.user!.id) {
        return res.status(403).json({ message: "Access denied" });
      }

      // Check if download is safe
      if (!secureDownloadManager.isDownloadSafe(downloadId)) {
        return res.status(403).json({
          message: "Cannot download file that is not verified as safe",
          state: download.state
        });
      }

      // Get file stream for download
      const { stream, fileName, fileSize } = await secureDownloadManager.getFileStream(downloadId);

      // Set headers for file download
      res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(fileName)}"`);
      res.setHeader('Content-Type', 'application/octet-stream');
      res.setHeader('Content-Length', fileSize);

      // Stream the file to the client
      stream.pipe(res);

      // Log the download
      gdprLogger.info(
        `File downloaded by user: ${fileName}`,
        "secureDownload",
        req.user!.id,
        { downloadId, fileSize }
      );
    } catch (error) {
      gdprLogger.error(
        `File download error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        "secureDownload",
        req.user?.id
      );

      res.status(500).json({
        message: "Failed to download file",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Get all user's secure downloads
  app.get("/api/secure-download", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const downloads = secureDownloadManager.getUserDownloads(req.user!.id);

      // Map to public response format
      const downloadList = downloads.map(download => ({
        downloadId: download.id,
        fileName: download.fileName,
        contentType: download.contentType,
        status: download.state,
        fileSize: download.fileSize,
        createdAt: download.createdAt,
        completedAt: download.completedAt,
        isSafe: download.state === 'verified_safe' || download.state === 'downloaded',
        isMalicious: download.state === 'verified_malicious'
      }));

      res.status(200).json({
        downloads: downloadList,
        count: downloadList.length
      });
    } catch (error) {
      gdprLogger.error(
        `Get user downloads error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        "secureDownload",
        req.user?.id
      );

      res.status(500).json({
        message: "Failed to get secure downloads",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Security Risk Translator API endpoint
  app.post("/api/security/translate-risk", async (req, res) => {
    try {
      const { risk } = req.body;

      if (!risk) {
        return res.status(400).json({
          message: "Security risk data is required",
          success: false
        });
      }

      // Log the translation request (GDPR compliant)
      gdprLogger.info(
        `Security risk translation requested: ${risk.type}`,
        'security-translation-api'
      );

      // Translate the technical risk using our translator service
      const translatedRisk = await securityRiskTranslator.translateRisk(risk);

      return res.status(200).json({
        success: true,
        translatedRisk
      });
    } catch (error) {
      gdprLogger.error(
        `Error in risk translation API: ${error instanceof Error ? error.message : String(error)}`,
        'security-translation-api'
      );

      return res.status(500).json({
        message: "Failed to translate security risk",
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Create HTTP server
  const httpServer = createServer(app);

  // Add WebSocket server for real-time scan notifications
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on('connection', (ws) => {
    log('WebSocket client connected', 'websocket');

    ws.on('message', (message) => {
      try {
        const data = JSON.parse(message.toString());

        // Handle client messages
        if (data.type === 'ping') {
          ws.send(JSON.stringify({ type: 'pong', timestamp: Date.now() }));
        }
      } catch (error) {
        log(`WebSocket error: ${error}`, 'websocket');
      }
    });

    ws.on('close', () => {
      log('WebSocket client disconnected', 'websocket');
    });

    // Send welcome message
    ws.send(JSON.stringify({
      type: 'info',
      message: 'Connected to Cygnil real-time notification service',
      timestamp: Date.now()
    }));
  });

  // Function to broadcast scan result to all connected clients
  // This will be used by the scan endpoints to notify clients
  (global as any).broadcastScanResult = (scanResult: any) => {
    const message = JSON.stringify({
      type: 'scan_result',
      data: scanResult,
      timestamp: Date.now()
    });

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  };

  return httpServer;
}
