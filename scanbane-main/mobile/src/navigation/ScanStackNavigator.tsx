import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from 'react-native-paper';

// Scan Screens
import ScanHomeScreen from '../screens/scan/ScanHomeScreen';
import UrlScanScreen from '../screens/scan/UrlScanScreen';
import FileScanScreen from '../screens/scan/FileScanScreen';
import ImageScanScreen from '../screens/scan/ImageScanScreen';
import AudioScanScreen from '../screens/scan/AudioScanScreen';
import VideoScanScreen from '../screens/scan/VideoScanScreen';
import SmishingDetectionScreen from '../screens/scan/SmishingDetectionScreen';
import ScanResultScreen from '../screens/scan/ScanResultScreen';

const Stack = createNativeStackNavigator();

const ScanStackNavigator = () => {
  const theme = useTheme();

  return (
    <Stack.Navigator
      initialRouteName="ScanHome"
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="ScanHome" 
        component={ScanHomeScreen} 
        options={{ 
          title: 'Select Scan Type'
        }} 
      />
      <Stack.Screen 
        name="UrlScan" 
        component={UrlScanScreen} 
        options={{ 
          title: 'URL Scanner'
        }} 
      />
      <Stack.Screen 
        name="FileScan" 
        component={FileScanScreen} 
        options={{ 
          title: 'File Scanner'
        }} 
      />
      <Stack.Screen 
        name="ImageScan" 
        component={ImageScanScreen} 
        options={{ 
          title: 'Image Scanner'
        }} 
      />
      <Stack.Screen 
        name="AudioScan" 
        component={AudioScanScreen} 
        options={{ 
          title: 'Audio Scanner'
        }} 
      />
      <Stack.Screen 
        name="VideoScan" 
        component={VideoScanScreen} 
        options={{ 
          title: 'Video Scanner'
        }} 
      />
      <Stack.Screen 
        name="SmishingDetection" 
        component={SmishingDetectionScreen} 
        options={{ 
          title: 'SMS Phishing Protection'
        }} 
      />
      <Stack.Screen 
        name="ScanResult" 
        component={ScanResultScreen} 
        options={{ 
          title: 'Scan Results'
        }} 
      />
    </Stack.Navigator>
  );
};

export default ScanStackNavigator;