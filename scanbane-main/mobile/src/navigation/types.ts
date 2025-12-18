// Navigation types for the app

// Root navigation types (Auth vs Main)
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

// Auth Stack Screens
export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  OtpVerification: { phoneNumber: string };
  Register: undefined;
};

// Main Tab Navigation
export type MainTabParamList = {
  Home: undefined;
  Scan: undefined;
  History: undefined;
  Profile: undefined;
};

// Scan Stack Navigation
export type ScanStackParamList = {
  ScanHome: undefined;
  UrlScan: undefined;
  FileScan: undefined;
  ImageScan: undefined;
  AudioScan: undefined;
  VideoScan: undefined;
  ScanResult: { scanId: number };
};

// Settings & Profile Stack
export type ProfileStackParamList = {
  ProfileHome: undefined;
  Settings: undefined;
  Subscription: undefined;
  About: undefined;
  PrivacyPolicy: undefined;
  TermsOfService: undefined;
};