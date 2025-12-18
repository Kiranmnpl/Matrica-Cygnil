#!/usr/bin/env python3
"""
Enhanced Steganography Detection for Cygnil

This module provides advanced detection of steganographic content in images
using multiple algorithms:
- LSB (Least Significant Bit) analysis
- Chi-square statistical test
- Sample pairs analysis
- RS (Regular-Singular) analysis
- Entropy calculation
- Histogram analysis
- Bit plane analysis

It's designed to detect even sophisticated steganography techniques.
"""

import os
import sys
import json
import logging
import numpy as np
import cv2
from PIL import Image
import io
import math
import tempfile
from scipy import stats
from collections import Counter

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger("StegDetector")

class StegDetector:
    """Advanced steganography detection class with multiple algorithms"""
    
    def __init__(self):
        """Initialize the detector with default thresholds"""
        self.chi_square_threshold = 0.1  # p-value threshold for chi-square test
        self.entropy_threshold = 7.5     # entropy threshold for suspicious content
        self.rs_threshold = 0.4          # RS analysis threshold
        self.statistical_confidence = 0.8 # confidence threshold for combined tests
    
    def load_image(self, image_data):
        """Load image from bytes"""
        try:
            # Try to load with PIL first
            with io.BytesIO(image_data) as stream:
                pil_img = Image.open(stream)
                pil_img = pil_img.convert('RGB')
                # Convert to numpy array
                return np.array(pil_img)
        except Exception as e:
            logger.error(f"Failed to load image with PIL: {e}")
            try:
                # Fallback to OpenCV
                nparr = np.frombuffer(image_data, np.uint8)
                img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
                if img is None:
                    raise ValueError("Failed to decode image with OpenCV")
                return cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
            except Exception as e2:
                logger.error(f"Failed to load image with OpenCV: {e2}")
                raise ValueError(f"Could not load image: {e} / {e2}")
    
    def extract_bit_planes(self, image):
        """Extract all 8 bit planes from the image"""
        bit_planes = []
        for bit in range(8):
            # Extract the bit plane for each color channel
            plane = np.bitwise_and(image, 2**bit) // 2**bit
            bit_planes.append(plane)
        return bit_planes
    
    def calculate_entropy(self, data):
        """Calculate Shannon entropy of data"""
        if len(data.shape) > 2:
            # For RGB images, average the entropy across channels
            entropy_sum = 0
            for channel in range(data.shape[2]):
                channel_data = data[:,:,channel].flatten()
                counts = Counter(channel_data)
                probs = [count/len(channel_data) for count in counts.values()]
                entropy_sum += -sum(p * math.log2(p) for p in probs if p > 0)
            return entropy_sum / data.shape[2]
        else:
            # For grayscale
            flat_data = data.flatten()
            counts = Counter(flat_data)
            probs = [count/len(flat_data) for count in counts.values()]
            return -sum(p * math.log2(p) for p in probs if p > 0)
    
    def chi_square_test(self, image):
        """Perform chi-square test on LSB plane"""
        if len(image.shape) > 2:
            # For color images, analyze each channel
            results = []
            for channel in range(image.shape[2]):
                channel_data = image[:,:,channel]
                lsb = np.bitwise_and(channel_data, 1)
                # Count frequencies of 0s and 1s
                observed = np.array([np.sum(lsb == 0), np.sum(lsb == 1)])
                expected = np.array([observed.sum() / 2, observed.sum() / 2])
                # Calculate chi-square test statistic
                chi2, p = stats.chisquare(observed, expected)
                results.append(p)
            # Return average p-value
            return sum(results) / len(results)
        else:
            # For grayscale
            lsb = np.bitwise_and(image, 1)
            observed = np.array([np.sum(lsb == 0), np.sum(lsb == 1)])
            expected = np.array([observed.sum() / 2, observed.sum() / 2])
            chi2, p = stats.chisquare(observed, expected)
            return p
    
    def rs_analysis(self, image):
        """
        Perform RS (Regular-Singular) steganalysis
        Returns the difference between R-S and R'-S' which indicates LSB replacement
        """
        if len(image.shape) > 2:
            # Convert to grayscale for RS analysis
            gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
        else:
            gray = image
        
        # Define mask patterns for flipping
        mask1 = np.array([1, 0, 1, 0])
        mask2 = np.array([0, 1, 0, 1])
        
        # Function to flip pixels based on mask
        def flip_pixels(block, mask):
            result = block.copy()
            for i in range(len(block)):
                if mask[i % len(mask)] == 1:
                    # Flip LSB
                    result[i] = result[i] ^ 1
            return result
        
        # Calculate discrimination function (sum of differences)
        def discrimination(block):
            return np.sum(np.abs(np.diff(block)))
        
        # Classify block as regular, singular, or unchanged
        def classify_rs(block, mask):
            d_orig = discrimination(block)
            d_flip = discrimination(flip_pixels(block, mask))
            
            if d_flip > d_orig:
                return "R"  # Regular
            elif d_flip < d_orig:
                return "S"  # Singular
            else:
                return "U"  # Unchanged
        
        # Perform RS analysis on the image
        h, w = gray.shape
        block_size = 4
        blocks = []
        
        # Extract blocks
        for i in range(0, h - block_size + 1, block_size):
            for j in range(0, w - block_size + 1, block_size):
                block = gray[i:i+block_size, j:j+block_size].flatten()
                blocks.append(block)
        
        if not blocks:
            return 0  # Image too small for analysis
        
        # Calculate R, S counts for original image
        r_count = sum(1 for block in blocks if classify_rs(block, mask1) == "R")
        s_count = sum(1 for block in blocks if classify_rs(block, mask1) == "S")
        
        # Get LSB flipped blocks
        flipped_blocks = []
        for block in blocks:
            flipped = block.copy()
            # Flip all LSBs
            for i in range(len(flipped)):
                flipped[i] = flipped[i] ^ 1
            flipped_blocks.append(flipped)
        
        # Calculate R', S' counts for inverted image
        r_inv_count = sum(1 for block in flipped_blocks if classify_rs(block, mask1) == "R")
        s_inv_count = sum(1 for block in flipped_blocks if classify_rs(block, mask1) == "S")
        
        # Calculate the fraction of blocks in each group
        total = len(blocks)
        r_frac = r_count / total
        s_frac = s_count / total
        r_inv_frac = r_inv_count / total
        s_inv_frac = s_inv_count / total
        
        # Calculate correlation metric (R-S and R'-S' should be close for clean images)
        # and far apart for stego images
        rs_diff = abs((r_frac - s_frac) - (r_inv_frac - s_inv_frac))
        
        return rs_diff
    
    def histogram_analysis(self, image):
        """
        Analyze histogram for signs of steganography
        Returns abnormality score (0-1)
        """
        # Convert to grayscale for histogram analysis
        if len(image.shape) > 2:
            gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
        else:
            gray = image
        
        # Calculate histogram
        hist = cv2.calcHist([gray], [0], None, [256], [0, 256])
        hist = hist.flatten() / hist.sum()  # Normalize
        
        # Calculate average absolute difference between adjacent bins
        diffs = np.abs(np.diff(hist))
        avg_diff = np.mean(diffs)
        
        # Calculate frequency of "peaks" and "valleys"
        peaks = np.sum((hist[1:-1] > hist[0:-2]) & (hist[1:-1] > hist[2:]))
        valleys = np.sum((hist[1:-1] < hist[0:-2]) & (hist[1:-1] < hist[2:]))
        
        # Clean images typically have smooth histograms
        # Stego images often have more peaks/valleys and higher average differences
        peak_valley_ratio = (peaks + valleys) / len(hist)
        
        # Combine metrics - higher values are more suspicious
        abnormality = (avg_diff * 10 + peak_valley_ratio) / 2
        
        # Scale to 0-1 range with saturation at extremes
        abnormality = min(1.0, max(0.0, abnormality * 5))
        
        return abnormality
    
    def sample_pairs_analysis(self, image):
        """
        Perform sample pairs analysis to detect LSB steganography
        Returns an estimate of message length (0-1)
        """
        if len(image.shape) > 2:
            # For color images, analyze each channel
            results = []
            for channel in range(image.shape[2]):
                channel_data = image[:,:,channel]
                # Create pairs of horizontally adjacent pixels
                pairs = np.column_stack((channel_data[:,:-1].flatten(), channel_data[:,1:].flatten()))
                
                # Count different types of pairs
                even_even = np.sum((pairs[:,0] % 2 == 0) & (pairs[:,1] % 2 == 0))
                odd_odd = np.sum((pairs[:,0] % 2 == 1) & (pairs[:,1] % 2 == 1))
                even_odd = np.sum((pairs[:,0] % 2 == 0) & (pairs[:,1] % 2 == 1))
                odd_even = np.sum((pairs[:,0] % 2 == 1) & (pairs[:,1] % 2 == 0))
                
                # Calculate asymmetry measure
                if (even_odd + odd_even) == 0:
                    asymmetry = 0
                else:
                    asymmetry = abs(even_odd - odd_even) / (even_odd + odd_even)
                
                # Calculate bias - should be near 0 for clean images
                if (even_even + odd_odd + even_odd + odd_even) == 0:
                    bias = 0
                else:
                    bias = abs((even_even + odd_odd) - (even_odd + odd_even)) / (even_even + odd_odd + even_odd + odd_even)
                
                # Estimate message length - higher values indicate more embedding
                estimate = max(0, min(1, 2 * (0.5 - asymmetry)))
                results.append(estimate)
            
            return sum(results) / len(results)
        else:
            # Create pairs of horizontally adjacent pixels
            pairs = np.column_stack((image[:,:-1].flatten(), image[:,1:].flatten()))
            
            # Count different types of pairs
            even_even = np.sum((pairs[:,0] % 2 == 0) & (pairs[:,1] % 2 == 0))
            odd_odd = np.sum((pairs[:,0] % 2 == 1) & (pairs[:,1] % 2 == 1))
            even_odd = np.sum((pairs[:,0] % 2 == 0) & (pairs[:,1] % 2 == 1))
            odd_even = np.sum((pairs[:,0] % 2 == 1) & (pairs[:,1] % 2 == 0))
            
            # Calculate asymmetry measure
            if (even_odd + odd_even) == 0:
                asymmetry = 0
            else:
                asymmetry = abs(even_odd - odd_even) / (even_odd + odd_even)
            
            # Estimate message length - higher values indicate more embedding
            estimate = max(0, min(1, 2 * (0.5 - asymmetry)))
            return estimate
    
    def bit_plane_correlation(self, image):
        """
        Analyze correlation between bit planes
        Lower correlation between LSB and other planes suggests steganography
        """
        # Extract bit planes
        bit_planes = self.extract_bit_planes(image)
        
        # Calculate correlation between LSB and other planes
        lsb_plane = bit_planes[0]
        correlations = []
        
        for i in range(1, len(bit_planes)):
            if len(image.shape) > 2:
                # For color images, average across channels
                corr_sum = 0
                count = 0
                for c in range(image.shape[2]):
                    # Avoid division by zero with constant bit planes
                    if np.std(lsb_plane[:,:,c]) > 0 and np.std(bit_planes[i][:,:,c]) > 0:
                        corr = np.corrcoef(lsb_plane[:,:,c].flatten(), bit_planes[i][:,:,c].flatten())[0,1]
                        if not np.isnan(corr):
                            corr_sum += corr
                            count += 1
                
                if count > 0:
                    correlations.append(abs(corr_sum / count))
            else:
                # For grayscale
                if np.std(lsb_plane) > 0 and np.std(bit_planes[i]) > 0:
                    corr = np.corrcoef(lsb_plane.flatten(), bit_planes[i].flatten())[0,1]
                    if not np.isnan(corr):
                        correlations.append(abs(corr))
        
        # Average correlation (lower values are more suspicious)
        if not correlations:
            return 0.5  # neutral value if correlations couldn't be computed
        return sum(correlations) / len(correlations)
    
    def detect_steganography(self, image_data):
        """
        Perform comprehensive steganography detection
        
        Args:
            image_data: Bytes containing the image
            
        Returns:
            dict: Detection results with confidence score
        """
        try:
            # Load image
            image = self.load_image(image_data)
            
            # Verify image was loaded properly
            if image is None or image.size == 0:
                return {
                    "hasSteganography": False,
                    "confidence": 0.0,
                    "error": "Failed to load image properly"
                }
            
            # Run detection algorithms
            chi_squared_result = self.chi_square_test(image)
            entropy_result = self.calculate_entropy(image)
            rs_result = self.rs_analysis(image)
            histogram_result = self.histogram_analysis(image)
            sample_pairs_result = self.sample_pairs_analysis(image)
            bit_correlation = self.bit_plane_correlation(image)
            
            # Analysis results
            analysis = {
                "chi_squared_p_value": float(chi_squared_result),
                "entropy": float(entropy_result),
                "rs_analysis": float(rs_result),
                "histogram_abnormality": float(histogram_result),
                "sample_pairs": float(sample_pairs_result),
                "bit_plane_correlation": float(bit_correlation)
            }
            
            # Calculate suspicion flags
            suspicious_flags = []
            
            if chi_squared_result < self.chi_square_threshold:
                suspicious_flags.append("chi_squared")
            
            if entropy_result > self.entropy_threshold:
                suspicious_flags.append("high_entropy")
            
            if rs_result > self.rs_threshold:
                suspicious_flags.append("rs_analysis")
            
            if histogram_result > 0.6:
                suspicious_flags.append("histogram_abnormality")
            
            if sample_pairs_result > 0.3:
                suspicious_flags.append("sample_pairs")
            
            if bit_correlation < 0.2:
                suspicious_flags.append("low_bit_correlation")
            
            # Calculate overall confidence
            # Weight the different methods based on reliability
            confidence = (
                (0.3 * (1 - chi_squared_result)) +  # Lower p-value = higher confidence
                (0.15 * min(1.0, entropy_result / 8)) +
                (0.2 * min(1.0, rs_result / 0.5)) +
                (0.15 * histogram_result) +
                (0.1 * sample_pairs_result) +
                (0.1 * (1 - bit_correlation))
            )
            
            # Threshold for determining if steganography is present
            has_steganography = len(suspicious_flags) >= 2 or confidence > self.statistical_confidence
            
            # Get metadata for additional context
            height, width = image.shape[:2]
            channels = 1 if len(image.shape) == 2 else image.shape[2]
            file_size = len(image_data)
            
            # Generate explanation
            if has_steganography:
                if len(suspicious_flags) >= 4:
                    explanation = "Strong evidence of steganography detected using multiple methods"
                else:
                    explanation = "Possible steganography detected, showing some statistical anomalies"
            else:
                explanation = "No strong indicators of steganography"
            
            # Detection categories based on flags
            category = "none"
            if "chi_squared" in suspicious_flags and ("rs_analysis" in suspicious_flags or "sample_pairs" in suspicious_flags):
                category = "lsb_replacement"
            elif "histogram_abnormality" in suspicious_flags and "high_entropy" in suspicious_flags:
                category = "frequency_domain"
            elif len(suspicious_flags) > 0:
                category = "possible_stego"
            
            # Detailed explanation based on flags
            details = []
            if "chi_squared" in suspicious_flags:
                details.append("Statistical distribution of least significant bits shows abnormal patterns")
            if "high_entropy" in suspicious_flags:
                details.append("Image has unusually high entropy, suggesting embedded data")
            if "rs_analysis" in suspicious_flags:
                details.append("Regular-Singular analysis indicates artificial LSB patterns")
            if "histogram_abnormality" in suspicious_flags:
                details.append("Histogram shows unusual patterns often associated with steganography")
            if "sample_pairs" in suspicious_flags:
                details.append("Sample pairs analysis suggests data may be hidden in the image")
            if "low_bit_correlation" in suspicious_flags:
                details.append("Abnormally low correlation between bit planes suggests manipulation")
            
            return {
                "hasSteganography": has_steganography,
                "confidence": float(confidence),
                "suspiciousFlags": suspicious_flags,
                "category": category,
                "explanation": explanation,
                "details": details,
                "metadata": {
                    "dimensions": f"{width}x{height}",
                    "channels": channels,
                    "fileSize": file_size
                },
                "analysis": analysis
            }
        except Exception as e:
            logger.error(f"Error detecting steganography: {e}")
            return {
                "hasSteganography": False,
                "confidence": 0.0,
                "error": str(e)
            }

def analyze_image_steganography(image_data):
    """API function for steganography detection integration"""
    try:
        detector = StegDetector()
        result = detector.detect_steganography(image_data)
        
        # Add a confidence level description for easier interpretation
        confidence = result.get("confidence", 0.0)
        if confidence > 0.8:
            confidence_level = "very high"
        elif confidence > 0.6:
            confidence_level = "high"
        elif confidence > 0.4:
            confidence_level = "medium"
        elif confidence > 0.2:
            confidence_level = "low"
        else:
            confidence_level = "very low"
        
        result["confidenceLevel"] = confidence_level
        
        # Print the result as JSON to stdout for the Node.js integration
        print(json.dumps(result))
        return result
        
    except Exception as e:
        error_result = {
            "hasSteganography": False,
            "confidence": 0.0,
            "error": str(e),
            "confidenceLevel": "error"
        }
        print(json.dumps(error_result))
        return error_result

# Main entry point
if __name__ == "__main__":
    # Check if file path is provided as argument
    if len(sys.argv) > 1:
        file_path = sys.argv[1]
        try:
            with open(file_path, 'rb') as f:
                image_data = f.read()
            analyze_image_steganography(image_data)
        except Exception as e:
            print(json.dumps({
                "error": str(e),
                "hasSteganography": False,
                "confidence": 0
            }))
    else:
        # Read image data from stdin
        image_data = sys.stdin.buffer.read()
        analyze_image_steganography(image_data)