import React from 'react';
import { Platform, Dimensions } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from './types';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Import screen stacks
import HomeScreen from '../screens/main/HomeScreen';
import ScanStackNavigator from './ScanStackNavigator';
import HistoryScreen from '../screens/main/HistoryScreen';
import ProfileStackNavigator from './ProfileStackNavigator';

const Tab = createBottomTabNavigator<MainTabParamList>();

// Get device dimensions for tablet detection
const { width, height } = Dimensions.get('window');
const isTablet = width > 768 || height > 768;

const MainTabNavigator = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.outline,
        tabBarStyle: {
          height: Platform.OS === 'ios' ? 88 : 60,
          paddingBottom: Platform.OS === 'ios' ? 30 : 10,
          paddingTop: 5,
          // For tablets, increase the size
          ...(isTablet && {
            height: Platform.OS === 'ios' ? 110 : 80,
            paddingBottom: Platform.OS === 'ios' ? 40 : 20,
          }),
        },
        tabBarLabelStyle: {
          fontSize: isTablet ? 14 : 12,
          fontWeight: '500',
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" color={color} size={isTablet ? size * 1.5 : size} />
          ),
        }}
      />
      <Tab.Screen
        name="Scan"
        component={ScanStackNavigator}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="shield-search" color={color} size={isTablet ? size * 1.5 : size} />
          ),
        }}
      />
      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="history" color={color} size={isTablet ? size * 1.5 : size} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStackNavigator}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="account" color={color} size={isTablet ? size * 1.5 : size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;