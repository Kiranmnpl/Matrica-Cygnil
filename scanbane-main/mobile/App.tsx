import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ActivityIndicator, ScrollView, Image, Alert } from 'react-native';
import * as SecureStore from 'expo-secure-store';

// API base URL - This will need to be replaced with your actual deployment URL
// For local testing on the same network, you can use your computer's local IP with the port
// Example: "http://192.168.1.100:5000"
const API_BASE_URL = "https://cygnil.replit.app";

type User = {
  id: number;
  username: string;
  phoneNumber: string;
  platform: string;
  subscriptionTier: string;
  scansUsed: number;
  scansLimit: number;
};

type LoginResponse = {
  message: string;
  otp?: string;
  userId?: number;
};

export default function App() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for existing auth token on app start
  useEffect(() => {
    const checkAuth = async () => {
      const savedUser = await SecureStore.getItemAsync('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
        setIsAuthenticated(true);
      }
    };
    checkAuth();
  }, []);

  // Request OTP
  const requestOtp = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      Alert.alert('Invalid Phone Number', 'Please enter a valid phone number');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/request-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phoneNumber,
          platform: 'mobile'
        }),
      });

      const data = await response.json() as LoginResponse;

      if (response.ok) {
        setOtpSent(true);
        Alert.alert('OTP Sent', `Verification code sent to ${phoneNumber}`);
        // For development only, show OTP directly
        if (data.otp) {
          Alert.alert('Development OTP', `Your OTP is: ${data.otp}`);
        }
      } else {
        Alert.alert('Error', data.message || 'Failed to send OTP');
      }
    } catch (error) {
      console.error('Error requesting OTP:', error);
      Alert.alert('Network Error', 'Unable to connect to the server');
    } finally {
      setIsLoading(false);
    }
  };

  // Verify OTP
  const verifyOtp = async () => {
    if (!otp || otp.length < 6) {
      Alert.alert('Invalid OTP', 'Please enter a valid OTP');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/verify-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phoneNumber,
          otp,
          platform: 'mobile'
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const userData = data as User;
        setUser(userData);
        setIsAuthenticated(true);
        await SecureStore.setItemAsync('user', JSON.stringify(userData));
      } else {
        const errorData = data as { message?: string };
        Alert.alert('Error', errorData.message || 'Invalid OTP');
      }
    } catch (error) {
      console.error('Error verifying OTP:', error);
      Alert.alert('Network Error', 'Unable to connect to the server');
    } finally {
      setIsLoading(false);
    }
  };

  // Logout
  const logout = async () => {
    setUser(null);
    setIsAuthenticated(false);
    setOtpSent(false);
    setOtp('');
    setPhoneNumber('');
    await SecureStore.deleteItemAsync('user');
  };

  // Auth screens
  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logoText}>Cygnil</Text>
          <Text style={styles.subtitle}>Intelligent Threat Protection</Text>
        </View>

        {!otpSent ? (
          <View style={styles.formContainer}>
            <Text style={styles.label}>Enter your phone number</Text>
            <TextInput
              style={styles.input}
              placeholder="+1 (123) 456-7890"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
            <TouchableOpacity
              style={styles.button}
              onPress={requestOtp}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Send Verification Code</Text>
              )}
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formContainer}>
            <Text style={styles.phoneDisplay}>Verification code sent to: {phoneNumber}</Text>
            <Text style={styles.label}>Enter verification code</Text>
            <TextInput
              style={styles.input}
              placeholder="6-digit code"
              keyboardType="number-pad"
              value={otp}
              onChangeText={setOtp}
              maxLength={6}
            />
            <TouchableOpacity
              style={styles.button}
              onPress={verifyOtp}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Verify & Login</Text>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={() => setOtpSent(false)}
              disabled={isLoading}
            >
              <Text style={styles.secondaryButtonText}>Back</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  }

  // Main app screen
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logoText}>Cygnil</Text>
        <Text style={styles.subtitle}>Mobile Protection</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.profileSection}>
          <Text style={styles.welcomeText}>Welcome, {user?.username}</Text>
          <Text style={styles.tierText}>
            Tier: {user?.subscriptionTier.toUpperCase()} •
            Scans: {user?.scansUsed}/{user?.scansLimit === -1 ? '∞' : user?.scansLimit}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Security Services</Text>

        <View style={styles.serviceGrid}>
          <TouchableOpacity style={styles.serviceCard}>
            <View style={[styles.serviceIcon, { backgroundColor: '#3b82f6' }]}>
              <Text style={styles.serviceIconText}>🔗</Text>
            </View>
            <Text style={styles.serviceName}>URL Scan</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.serviceCard}>
            <View style={[styles.serviceIcon, { backgroundColor: '#ef4444' }]}>
              <Text style={styles.serviceIconText}>📁</Text>
            </View>
            <Text style={styles.serviceName}>File Scan</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.serviceCard}>
            <View style={[styles.serviceIcon, { backgroundColor: '#8b5cf6' }]}>
              <Text style={styles.serviceIconText}>🖼️</Text>
            </View>
            <Text style={styles.serviceName}>Image Scan</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.serviceCard}>
            <View style={[styles.serviceIcon, { backgroundColor: '#10b981' }]}>
              <Text style={styles.serviceIconText}>🎵</Text>
            </View>
            <Text style={styles.serviceName}>Audio Scan</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#3b82f6',
    paddingVertical: 50,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  logoText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
  },
  formContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    margin: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 6,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#3b82f6',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#3b82f6',
  },
  secondaryButtonText: {
    color: '#3b82f6',
    fontSize: 16,
    fontWeight: '600',
  },
  phoneDisplay: {
    marginBottom: 20,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  profileSection: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  tierText: {
    color: '#666',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  serviceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    backgroundColor: 'white',
    width: '48%',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  serviceIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  serviceIconText: {
    fontSize: 24,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '500',
  },
  logoutButton: {
    backgroundColor: '#f3f4f6',
    padding: 15,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  logoutText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '600',
  },
});