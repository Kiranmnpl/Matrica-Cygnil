import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, Button, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const ScanHomeScreen = () => {
  const navigation = useNavigation();
  const theme = useTheme();

  const scanOptions = [
    {
      id: 'url',
      title: 'URL Scan',
      description: 'Scan web addresses for threats including phishing, malware, and scams.',
      icon: 'web',
      screenName: 'UrlScan',
      color: '#007AFF'
    },
    {
      id: 'sms',
      title: 'SMS Phishing Protection',
      description: 'Detect smishing (SMS phishing) attempts in text messages.',
      icon: 'message-alert',
      screenName: 'SmishingDetection',
      color: '#FF9500'
    },
    {
      id: 'file',
      title: 'File Scan',
      description: 'Analyze files for malware, viruses, and other threats.',
      icon: 'file-document',
      screenName: 'FileScan',
      color: '#5856D6'
    },
    {
      id: 'image',
      title: 'Image Scan',
      description: 'Detect hidden data and steganography in images.',
      icon: 'image',
      screenName: 'ImageScan',
      color: '#FF2D55'
    },
    {
      id: 'audio',
      title: 'Audio Scan',
      description: 'Analyze audio files for hidden messages and steganography.',
      icon: 'music-note',
      screenName: 'AudioScan',
      color: '#34C759'
    },
    {
      id: 'video',
      title: 'Video Scan',
      description: 'Scan videos for concealed threats and steganography.',
      icon: 'video',
      screenName: 'VideoScan',
      color: '#AF52DE'
    }
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.cardsContainer}>
        {scanOptions.map((option) => (
          <Card 
            key={option.id} 
            style={styles.card}
            onPress={() => navigation.navigate(option.screenName)}
          >
            <Card.Content style={styles.cardContent}>
              <View style={[styles.iconContainer, { backgroundColor: option.color }]}>
                <MaterialCommunityIcons name={option.icon} size={30} color="#FFFFFF" />
              </View>
              <View style={styles.textContainer}>
                <Title style={styles.cardTitle}>{option.title}</Title>
                <Paragraph style={styles.cardDescription}>{option.description}</Paragraph>
              </View>
            </Card.Content>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  cardsContainer: {
    padding: 16
  },
  card: {
    marginBottom: 16,
    elevation: 2,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default ScanHomeScreen;