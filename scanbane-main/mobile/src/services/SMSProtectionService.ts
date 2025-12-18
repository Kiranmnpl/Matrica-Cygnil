import * as SMS from 'expo-sms';
import * as Linking from 'expo-linking';
import { Alert, Platform } from 'react-native';
import { scanUrl } from '../api/scanService';

/**
 * Check if SMS functionality is available on the device
 * @returns Promise resolving to boolean indicating availability
 */
export const isSMSAvailable = async (): Promise<boolean> => {
  const isAvailable = await SMS.isAvailableAsync();
  return isAvailable;
};

/**
 * Extract URLs from a text message
 * @param text The message text to analyze
 * @returns Array of detected URLs
 */
export const extractUrls = (text: string): string[] => {
  if (!text) return [];
  
  // URL regex pattern - detects common URL formats
  const urlRegex = /(?:https?:\/\/|www\.)[^\s]+(?:\.[^\s]+)+/g;
  const shortUrlRegex = /\b(?:bit\.ly|tinyurl\.com|goo\.gl|t\.co|tr\.im|is\.gd|buff\.ly|ow\.ly)\/[a-zA-Z0-9_-]+/g;
  
  const standardUrls = text.match(urlRegex) || [];
  const shortUrls = text.match(shortUrlRegex) || [];
  
  // Combine and remove duplicates
  return [...new Set([...standardUrls, ...shortUrls])];
};

/**
 * Check message for suspicious patterns associated with smishing
 * @param text The text message to analyze
 * @returns Object with analysis results
 */
export const checkSuspiciousPatterns = (text: string): { 
  isSuspicious: boolean;
  patterns: string[];
} => {
  const lowercaseText = text.toLowerCase();
  const suspiciousPatterns = [];
  
  // Common smishing keywords and phrases
  const keywords = [
    { pattern: /urgent|immediate|alert|warning|attention/g, description: "Urgency language" },
    { pattern: /account.*(?:suspend|deactivate|verify|confirm)/g, description: "Account security threat" },
    { pattern: /bank|credit card|payment|transfer/g, description: "Financial terms" },
    { pattern: /click|tap|follow|download/g, description: "Action requests" },
    { pattern: /prize|won|winner|reward|gift/g, description: "Prize claims" },
    { pattern: /password|verify|login|sign in|credentials/g, description: "Login requests" },
    { pattern: /limited time|offer|expires|today only/g, description: "Time pressure" },
    { pattern: /ssn|social security|tax|irs/g, description: "Government impersonation" },
    { pattern: /unusual activity|suspicious|login attempt/g, description: "Security alerts" },
    { pattern: /delivery|package|shipment|tracking/g, description: "Package delivery" }
  ];
  
  keywords.forEach(({ pattern, description }) => {
    if (pattern.test(lowercaseText)) {
      suspiciousPatterns.push(description);
    }
  });
  
  // Check for excessive punctuation (!!!!, ????)
  if (/(!{2,}|\?{2,})/.test(text)) {
    suspiciousPatterns.push("Excessive punctuation");
  }
  
  // Check for unusual domain extensions
  const urls = extractUrls(text);
  const suspiciousTLDs = /\.(xyz|top|club|online|site|fun|work|bid|stream)/i;
  
  urls.forEach(url => {
    if (suspiciousTLDs.test(url)) {
      suspiciousPatterns.push("Suspicious domain extension");
    }
  });
  
  return {
    isSuspicious: suspiciousPatterns.length > 0,
    patterns: suspiciousPatterns
  };
};

/**
 * Scan a text message for smishing threats
 * @param messageText The message text to analyze
 * @returns Promise resolving to scan results
 */
export const scanMessage = async (messageText: string): Promise<{
  isThreat: boolean;
  urls: string[];
  maliciousUrls: string[];
  suspiciousPatterns: string[];
  threatLevel: 'safe' | 'suspicious' | 'dangerous';
  recommendation: string;
}> => {
  // Extract URLs from the message
  const urls = extractUrls(messageText);
  
  // Check for suspicious patterns
  const { patterns } = checkSuspiciousPatterns(messageText);
  
  // Default response
  const result = {
    isThreat: false,
    urls,
    maliciousUrls: [],
    suspiciousPatterns: patterns,
    threatLevel: 'safe' as const,
    recommendation: 'This message appears to be safe based on our analysis.'
  };
  
  // If suspicious patterns found but no URLs, mark as suspicious
  if (patterns.length > 0 && urls.length === 0) {
    result.isThreat = true;
    result.threatLevel = 'suspicious';
    result.recommendation = 'This message contains suspicious language patterns commonly found in scam messages. Be cautious and verify with the sender through official channels before taking any action.';
    return result;
  }
  
  // If no URLs, return early
  if (urls.length === 0) {
    return result;
  }
  
  // Analyze each URL
  const maliciousUrls: string[] = [];
  let hasHighThreat = false;
  
  try {
    // Scan each URL
    for (const url of urls) {
      try {
        const scanResult = await scanUrl(url);
        
        if (scanResult.result === 'malicious' || scanResult.result === 'suspicious') {
          maliciousUrls.push(url);
          
          if (scanResult.result === 'malicious') {
            hasHighThreat = true;
          }
        }
      } catch (error) {
        console.error(`Error scanning URL ${url}:`, error);
        // Continue with next URL
      }
    }
    
    // Update result based on URL scans
    if (maliciousUrls.length > 0) {
      result.isThreat = true;
      result.maliciousUrls = maliciousUrls;
      
      if (hasHighThreat) {
        result.threatLevel = 'dangerous';
        result.recommendation = 'WARNING: This message contains dangerous links that may steal your information or harm your device. Do not click any links, delete the message, and block the sender.';
      } else {
        result.threatLevel = 'suspicious';
        result.recommendation = 'This message contains suspicious links that may be attempting to trick you. Be careful and verify with the sender through official channels before clicking any links.';
      }
    } else if (patterns.length > 0) {
      // If URLs are safe but suspicious patterns exist
      result.isThreat = true;
      result.threatLevel = 'suspicious';
      result.recommendation = 'While the links in this message appear safe, the language patterns are suspicious. Be cautious and verify with the sender through official channels.';
    }
    
    return result;
  } catch (error) {
    console.error('Error in message scanning:', error);
    
    // Fallback to pattern-based analysis if API fails
    if (patterns.length > 0) {
      result.isThreat = true;
      result.threatLevel = 'suspicious';
      result.recommendation = 'This message contains suspicious language patterns. Unable to verify links - proceed with caution and verify with the sender through official channels.';
    }
    
    return result;
  }
};