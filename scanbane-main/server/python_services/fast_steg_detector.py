#!/usr/bin/env python3
"""
Fast Steganography Detector for Cygnil

This module provides quick, initial scanning capabilities for potential steganography
without the heavy computational cost of the advanced analysis.
"""

import os
import sys
import json
import logging
import numpy as np
from PIL import Image
import io
import math
from collections import Counter

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger("FastStegDetector")

class FastStegDetector:
    """Fast steganography detection class focused on LSB analysis"""
    
    def __init__(self):
        """Initialize the detector with default thresholds"""
        self.entropy_threshold = 7.5     # entropy threshold for suspicious content
        self.statistical_confidence = 0.65 # confidence threshold
    
    def load_image(self, image_data):
        """Load image from bytes"""
        try:
            # Try to load with PIL
            with io.BytesIO(image_data) as stream:
                pil_img = Image.open(stream)
                pil_img = pil_img.convert('RGB')
                # Convert to numpy array
                return np.array(pil_img)
        except Exception as e:
            logger.error(f"Failed to load image: {e}")
            raise ValueError(f"Could not load image: {e}")
    
    def extract_lsb_plane(self, image):
        """Extract LSB plane from the image"""
        if len(image.shape) > 2:
            # For color images
            lsb_planes = []
            for channel in range(image.shape[2]):
                channel_data = image[:,:,channel]
                lsb = np.bitwise_and(channel_data, 1)
                lsb_planes.append(lsb)
            return lsb_planes
        else:
            # For grayscale
            return np.bitwise_and(image, 1)
    
    def calculate_entropy(self, data):
        """Calculate Shannon entropy of data"""
        # Flatten the data
        flat_data = data.flatten()
        # Count occurrences of each value
        counts = Counter(flat_data)
        # Calculate probabilities
        probs = [count/len(flat_data) for count in counts.values()]
        # Calculate entropy
        return -sum(p * math.log2(p) for p in probs if p > 0)
    
    def analyze_lsb_distribution(self, lsb_plane):
        """Analyze distribution of 0s and 1s in LSB plane"""
        # Count 0s and 1s
        zeros = np.sum(lsb_plane == 0)
        ones = np.sum(lsb_plane == 1)
        total = zeros + ones
        
        # Calculate probabilities
        p_zero = zeros / total
        p_one = ones / total
        
        # Calculate chi-square like metric (deviation from 50/50)
        # In perfect random distribution, we expect p_zero = p_one = 0.5
        deviation = abs(p_zero - 0.5) * 2  # Scale to 0-1
        
        return {
            'zeros': int(zeros),
            'ones': int(ones),
            'total': int(total),
            'p_zero': float(p_zero),
            'p_one': float(p_one),
            'deviation': float(deviation)
        }
    
    def detect_steganography(self, image_data):
        """
        Perform fast steganography detection
        
        Args:
            image_data: Bytes containing the image
            
        Returns:
            dict: Detection results with confidence score
        """
        try:
            # Load image
            image = self.load_image(image_data)
            
            # Extract LSB plane
            lsb_planes = self.extract_lsb_plane(image)
            
            # Analysis results for each channel
            analysis_results = []
            
            if isinstance(lsb_planes, list):
                # Color image
                for i, plane in enumerate(lsb_planes):
                    entropy = self.calculate_entropy(plane)
                    distribution = self.analyze_lsb_distribution(plane)
                    analysis_results.append({
                        'channel': ['red', 'green', 'blue'][i],
                        'entropy': float(entropy),
                        'distribution': distribution
                    })
            else:
                # Grayscale image
                entropy = self.calculate_entropy(lsb_planes)
                distribution = self.analyze_lsb_distribution(lsb_planes)
                analysis_results.append({
                    'channel': 'grayscale',
                    'entropy': float(entropy),
                    'distribution': distribution
                })
            
            # Calculate entropy and distribution metrics
            avg_entropy = sum(r['entropy'] for r in analysis_results) / len(analysis_results)
            avg_deviation = sum(r['distribution']['deviation'] for r in analysis_results) / len(analysis_results)
            
            # Determine if steganography is present
            suspicion_flags = []
            
            if avg_entropy > self.entropy_threshold:
                suspicion_flags.append('high_entropy')
            
            if avg_deviation < 0.1:  # Very uniform distribution (close to 50/50)
                suspicion_flags.append('uniform_distribution')
            
            # Calculate overall confidence
            confidence = (
                (0.6 * min(1.0, avg_entropy / 8)) +  # Higher entropy = higher suspicion
                (0.4 * (1 - avg_deviation))           # More uniform = higher suspicion
            )
            
            # Threshold for determining if steganography is present
            has_steganography = len(suspicion_flags) > 0 and confidence > self.statistical_confidence
            
            # Get image metadata
            height, width = image.shape[:2]
            channels = 1 if len(image.shape) == 2 else image.shape[2]
            file_size = len(image_data)
            
            # Generate explanation
            if has_steganography:
                explanation = "Potential steganography detected based on LSB analysis"
                if 'high_entropy' in suspicion_flags:
                    explanation += ". The LSB plane has unusually high entropy."
                if 'uniform_distribution' in suspicion_flags:
                    explanation += ". The distribution of 0s and 1s is suspiciously uniform."
            else:
                explanation = "No strong indicators of steganography in LSB analysis"
            
            return {
                "hasSteganography": has_steganography,
                "confidence": float(confidence),
                "suspiciousFlags": suspicion_flags,
                "explanation": explanation,
                "metadata": {
                    "dimensions": f"{width}x{height}",
                    "channels": channels,
                    "fileSize": file_size
                },
                "analysis": analysis_results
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
        detector = FastStegDetector()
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