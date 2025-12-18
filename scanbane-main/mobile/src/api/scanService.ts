import axios from 'axios';
import * as FileSystem from 'expo-file-system';
import { API_BASE_URL, getCommonHeaders, API_TIMEOUT } from './config';

// API endpoints
const API_ENDPOINTS = {
  URL_SCAN: '/api/url/scan',
  FILE_SCAN: '/api/file/scan',
  IMAGE_SCAN: '/api/image/scan',
  AUDIO_SCAN: '/api/audio/scan',
  VIDEO_SCAN: '/api/video/scan',
  SCAN_HISTORY: '/api/scan/history'
};

// Create axios instance with configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: getCommonHeaders()
});

/**
 * Scan a URL for threats
 * @param url The URL to scan
 * @returns Promise with scan results
 */
export const scanUrl = async (url: string) => {
  try {
    const response = await apiClient.post(
      API_ENDPOINTS.URL_SCAN,
      { url },
      { headers: getCommonHeaders() }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || 'Error scanning URL');
    }
    throw new Error('Network error occurred while scanning URL');
  }
};

/**
 * Upload and scan a file
 * @param fileUri Local file URI
 * @param fileName Original file name
 * @param fileType MIME type of the file
 * @returns Promise with scan results
 */
export const scanFile = async (fileUri: string, fileName: string, fileType: string) => {
  try {
    const formData = new FormData();
    const fileInfo = await FileSystem.getInfoAsync(fileUri);
    
    if (!fileInfo.exists) {
      throw new Error('File does not exist');
    }
    
    // Create file object for upload
    // @ts-ignore - Type issues with FormData in React Native
    formData.append('file', {
      uri: fileUri,
      name: fileName,
      type: fileType
    });
    
    const response = await apiClient.post(
      API_ENDPOINTS.FILE_SCAN,
      formData,
      {
        headers: {
          ...getCommonHeaders(),
          'Content-Type': 'multipart/form-data'
        }
      }
    );
    
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || 'Error scanning file');
    }
    throw new Error('Network error occurred while scanning file');
  }
};

/**
 * Upload and scan an image for steganography and threats
 * @param imageUri Local image URI
 * @param imageName Original image name
 * @param imageType MIME type of the image
 * @returns Promise with scan results
 */
export const scanImage = async (imageUri: string, imageName: string, imageType: string) => {
  try {
    const formData = new FormData();
    const fileInfo = await FileSystem.getInfoAsync(imageUri);
    
    if (!fileInfo.exists) {
      throw new Error('Image file does not exist');
    }
    
    // Create file object for upload
    // @ts-ignore - Type issues with FormData in React Native
    formData.append('image', {
      uri: imageUri,
      name: imageName,
      type: imageType
    });
    
    const response = await apiClient.post(
      API_ENDPOINTS.IMAGE_SCAN,
      formData,
      {
        headers: {
          ...getCommonHeaders(),
          'Content-Type': 'multipart/form-data'
        }
      }
    );
    
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || 'Error scanning image');
    }
    throw new Error('Network error occurred while scanning image');
  }
};

/**
 * Upload and scan an audio file for steganography and threats
 * @param audioUri Local audio URI
 * @param audioName Original audio name
 * @param audioType MIME type of the audio
 * @returns Promise with scan results
 */
export const scanAudio = async (audioUri: string, audioName: string, audioType: string) => {
  try {
    const formData = new FormData();
    const fileInfo = await FileSystem.getInfoAsync(audioUri);
    
    if (!fileInfo.exists) {
      throw new Error('Audio file does not exist');
    }
    
    // Create file object for upload
    // @ts-ignore - Type issues with FormData in React Native
    formData.append('audio', {
      uri: audioUri,
      name: audioName,
      type: audioType
    });
    
    const response = await apiClient.post(
      API_ENDPOINTS.AUDIO_SCAN,
      formData,
      {
        headers: {
          ...getCommonHeaders(),
          'Content-Type': 'multipart/form-data'
        }
      }
    );
    
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || 'Error scanning audio');
    }
    throw new Error('Network error occurred while scanning audio');
  }
};

/**
 * Upload and scan a video file for steganography and threats
 * @param videoUri Local video URI
 * @param videoName Original video name
 * @param videoType MIME type of the video
 * @returns Promise with scan results
 */
export const scanVideo = async (videoUri: string, videoName: string, videoType: string) => {
  try {
    const formData = new FormData();
    const fileInfo = await FileSystem.getInfoAsync(videoUri);
    
    if (!fileInfo.exists) {
      throw new Error('Video file does not exist');
    }
    
    // Create file object for upload
    // @ts-ignore - Type issues with FormData in React Native
    formData.append('video', {
      uri: videoUri,
      name: videoName,
      type: videoType
    });
    
    const response = await apiClient.post(
      API_ENDPOINTS.VIDEO_SCAN,
      formData,
      {
        headers: {
          ...getCommonHeaders(),
          'Content-Type': 'multipart/form-data'
        }
      }
    );
    
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || 'Error scanning video');
    }
    throw new Error('Network error occurred while scanning video');
  }
};

/**
 * Get user's scan history
 * @param limit Optional limit on number of results
 * @returns Promise with scan history
 */
export const getScanHistory = async (limit?: number) => {
  try {
    const response = await apiClient.get(
      API_ENDPOINTS.SCAN_HISTORY,
      {
        params: { limit },
        headers: getCommonHeaders()
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || 'Error retrieving scan history');
    }
    throw new Error('Network error occurred while retrieving scan history');
  }
};