import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS, getCommonHeaders, API_TIMEOUT } from './config';
import * as SecureStore from 'expo-secure-store';

// Setup axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: getCommonHeaders()
});

// Types
export type User = {
  id: number;
  username: string;
  phoneNumber: string;
  email?: string;
  platform: string;
  subscriptionTier: string;
  scansUsed: number;
  scansLimit: number;
  createdAt: string;
};

export type RegisterRequest = {
  username: string;
  phoneNumber: string;
  email?: string;
  platform: string;
};

export type OtpRequest = {
  phoneNumber: string;
};

export type OtpVerifyRequest = {
  phoneNumber: string;
  otp: string;
};

// Auth service functions
const AuthService = {
  /**
   * Register a new user
   */
  register: async (userData: RegisterRequest): Promise<User> => {
    try {
      // Registration requires password for mobile users too, generate a random one
      // This is secure as the user will authenticate via OTP
      const randomPassword = Math.random().toString(36).slice(-10) + 
                            Math.random().toString(36).slice(-10);
      
      const response = await apiClient.post(API_ENDPOINTS.REGISTER, {
        ...userData,
        password: randomPassword,
        platform: 'mobile' // Ensure platform is set for mobile users
      });
      
      // Store user information in secure storage
      await SecureStore.setItemAsync('user', JSON.stringify(response.data));
      
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message || 'Registration failed');
      }
      throw new Error('Network error during registration');
    }
  },

  /**
   * Request an OTP for phone verification
   */
  requestOtp: async (data: OtpRequest): Promise<{ message: string, otp?: string, userId?: number }> => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.REQUEST_OTP, {
        ...data,
        platform: 'mobile' // Ensure platform is set for mobile users
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message || 'Failed to send verification code');
      }
      throw new Error('Network error during OTP request');
    }
  },

  /**
   * Verify OTP and login
   */
  verifyOtp: async (data: OtpVerifyRequest): Promise<User> => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.VERIFY_OTP, {
        ...data,
        platform: 'mobile' // Ensure platform is set for mobile users
      });
      
      // Store user information in secure storage
      // The backend returns the full user object directly
      await SecureStore.setItemAsync('user', JSON.stringify(response.data));
      
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        throw new Error(error.response.data.message || 'Verification failed');
      }
      throw new Error('Network error during OTP verification');
    }
  },

  /**
   * Get current logged in user
   */
  getCurrentUser: async (): Promise<User | null> => {
    try {
      const response = await apiClient.get(API_ENDPOINTS.CURRENT_USER);
      
      // Update stored user information
      await SecureStore.setItemAsync('user', JSON.stringify(response.data));
      
      return response.data;
    } catch (error) {
      // If 401 Unauthorized, clear the stored user data
      if (axios.isAxiosError(error) && error.response && error.response.status === 401) {
        await SecureStore.deleteItemAsync('user');
        return null;
      }
      
      // Try to return stored user if network error
      const storedUser = await SecureStore.getItemAsync('user');
      if (storedUser) {
        return JSON.parse(storedUser);
      }
      
      return null;
    }
  },

  /**
   * Logout user
   */
  logout: async (): Promise<void> => {
    try {
      await apiClient.post(API_ENDPOINTS.LOGOUT);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Always clear user from secure storage
      await SecureStore.deleteItemAsync('user');
    }
  },

  /**
   * Add auth token to requests (for future JWT implementation)
   */
  setAuthToken: async (token: string) => {
    await SecureStore.setItemAsync('authToken', token);
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  },
};

export default AuthService;