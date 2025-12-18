import Constants from 'expo-constants';
import * as SecureStore from 'expo-secure-store';

// API configuration
export const API_BASE_URL = 'https://api.cygnil.com'; // Replace with your actual API URL
export const API_TIMEOUT = 30000; // 30 seconds

// API endpoints
export const API_ENDPOINTS = {
  LOGIN: '/api/login',
  REGISTER: '/api/register',
  REQUEST_OTP: '/api/auth/otp/request',
  VERIFY_OTP: '/api/auth/otp/verify',
  USER: '/api/user',
  URL_SCAN: '/api/url/scan',
  FILE_SCAN: '/api/file/scan',
  IMAGE_SCAN: '/api/image/scan',
  AUDIO_SCAN: '/api/audio/scan',
  VIDEO_SCAN: '/api/video/scan',
  SCAN_HISTORY: '/api/scan/history',
  LOGOUT: '/api/logout',
  CURRENT_USER: '/api/user',
};

// Authentication token key for secure storage
export const AUTH_TOKEN_KEY = 'cygnil_auth_token';
export const USER_DATA_KEY = 'cygnil_user_data';

/**
 * Get common headers for API requests
 * @returns Object with headers including authentication if available
 */
export const getCommonHeaders = async () => {
  const headers: { [key: string]: string } = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-Client-Platform': 'mobile',
    'X-App-Version': Constants.expoConfig?.version || '1.0.0',
  };

  try {
    const token = await SecureStore.getItemAsync(AUTH_TOKEN_KEY);
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  } catch (error) {
    console.error('Error retrieving auth token:', error);
  }

  return headers;
};

/**
 * Helper function to get common headers synchronously
 * For use with axios default headers or initial config
 * @returns Object with basic headers (without authentication)
 */
export const getBasicHeaders = () => {
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-Client-Platform': 'mobile',
    'X-App-Version': Constants.expoConfig?.version || '1.0.0',
  };
};

/**
 * Store authentication token securely
 * @param token JWT token from server
 */
export const storeAuthToken = async (token: string) => {
  try {
    await SecureStore.setItemAsync(AUTH_TOKEN_KEY, token);
  } catch (error) {
    console.error('Error storing auth token:', error);
    throw new Error('Could not store authentication token');
  }
};

/**
 * Clear authentication token on logout
 */
export const clearAuthToken = async () => {
  try {
    await SecureStore.deleteItemAsync(AUTH_TOKEN_KEY);
    await SecureStore.deleteItemAsync(USER_DATA_KEY);
  } catch (error) {
    console.error('Error clearing auth token:', error);
  }
};