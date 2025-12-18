import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import AuthService, { User, RegisterRequest, OtpRequest, OtpVerifyRequest } from '../api/authService';
import * as SecureStore from 'expo-secure-store';

// Define the shape of our context
type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  otpSent: boolean;
  tempPhoneNumber: string;
  register: (data: RegisterRequest) => Promise<User>;
  requestOtp: (data: OtpRequest) => Promise<void>;
  verifyOtp: (data: OtpVerifyRequest) => Promise<User>;
  logout: () => Promise<void>;
  setTempPhoneNumber: (phone: string) => void;
  setOtpSent: (sent: boolean) => void;
  error: string | null;
  clearError: () => void;
};

// Create the context with a default value
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider component
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [otpSent, setOtpSent] = useState(false);
  const [tempPhoneNumber, setTempPhoneNumber] = useState('');
  
  // Check if user is already logged in
  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        setIsLoading(true);
        const storedUser = await SecureStore.getItemAsync('user');
        
        if (storedUser) {
          // Verify with server that session is still valid
          const currentUser = await AuthService.getCurrentUser();
          if (currentUser) {
            setUser(currentUser);
          }
        }
      } catch (err) {
        console.error('Auth check error:', err);
        // Clear any invalid session data
        await SecureStore.deleteItemAsync('user');
      } finally {
        setIsLoading(false);
      }
    };

    checkLoginStatus();
  }, []);

  // Register a new user
  const register = async (data: RegisterRequest): Promise<User> => {
    try {
      setIsLoading(true);
      const newUser = await AuthService.register(data);
      setUser(newUser);
      return newUser;
    } catch (err: any) {
      setError(err.message || 'Registration failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Request OTP for phone number
  const requestOtp = async (data: OtpRequest): Promise<void> => {
    try {
      setIsLoading(true);
      await AuthService.requestOtp(data);
      setOtpSent(true);
      setTempPhoneNumber(data.phoneNumber);
    } catch (err: any) {
      setError(err.message || 'Failed to send verification code');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Verify OTP and login
  const verifyOtp = async (data: OtpVerifyRequest): Promise<User> => {
    try {
      setIsLoading(true);
      const loggedInUser = await AuthService.verifyOtp(data);
      setUser(loggedInUser);
      setOtpSent(false);
      setTempPhoneNumber('');
      return loggedInUser;
    } catch (err: any) {
      setError(err.message || 'Verification failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Logout the user
  const logout = async (): Promise<void> => {
    try {
      setIsLoading(true);
      await AuthService.logout();
      setUser(null);
    } catch (err: any) {
      setError(err.message || 'Logout failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Clear any error messages
  const clearError = () => setError(null);

  // The context value that will be provided
  const contextValue: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    otpSent,
    tempPhoneNumber,
    register,
    requestOtp,
    verifyOtp,
    logout,
    setTempPhoneNumber,
    setOtpSent,
    error,
    clearError
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;