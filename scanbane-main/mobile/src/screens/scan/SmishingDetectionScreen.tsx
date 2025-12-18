import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView, TouchableOpacity } from 'react-native';
import { Headline, Subheading, Card, Button, TextInput, Paragraph, Chip, ActivityIndicator, List, Divider, Surface } from 'react-native-paper';
import { MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';
import * as SMS from 'expo-sms';

import { 
  scanMessage, 
  isSMSAvailable, 
  extractUrls, 
  checkSuspiciousPatterns 
} from '../../services/SMSProtectionService';

const SmishingDetectionScreen = ({ navigation }) => {
  const [message, setMessage] = useState('');
  const [scanning, setScanning] = useState(false);
  const [smsAvailable, setSmsAvailable] = useState(false);
  const [scanResults, setScanResults] = useState(null);
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    // Check if SMS is available on the device
    const checkSmsAvailability = async () => {
      const available = await isSMSAvailable();
      setSmsAvailable(available);
    };
    
    checkSmsAvailability();
  }, []);

  // Live URL detection as the user types
  useEffect(() => {
    if (message) {
      const foundUrls = extractUrls(message);
      setUrls(foundUrls);
      
      // Preview of suspicious patterns
      if (foundUrls.length > 0) {
        const { isSuspicious } = checkSuspiciousPatterns(message);
        if (isSuspicious) {
          // Just show a hint, don't alert
        }
      }
    } else {
      setUrls([]);
    }
  }, [message]);

  const handleScan = async () => {
    if (!message.trim()) {
      Alert.alert('Error', 'Please enter a message to scan.');
      return;
    }
    
    setScanning(true);
    setScanResults(null);
    
    try {
      const results = await scanMessage(message);
      setScanResults(results);
    } catch (error) {
      Alert.alert('Error', 'An error occurred during scanning: ' + error.message);
    } finally {
      setScanning(false);
    }
  };

  const renderUrlList = () => {
    if (urls.length === 0) return null;
    
    return (
      <Card style={styles.urlCard}>
        <Card.Title title="Detected URLs" />
        <Card.Content>
          {urls.map((url, index) => (
            <Chip 
              key={index} 
              icon="link"
              style={styles.urlChip}
            >
              {url.length > 30 ? url.substring(0, 30) + '...' : url}
            </Chip>
          ))}
        </Card.Content>
      </Card>
    );
  };

  const getThreatColor = (level) => {
    switch (level) {
      case 'dangerous':
        return '#FF3B30';
      case 'suspicious':
        return '#FF9500';
      case 'safe':
        return '#34C759';
      default:
        return '#8E8E93';
    }
  };

  const renderResults = () => {
    if (!scanResults) return null;
    
    const { 
      isThreat, 
      urls, 
      maliciousUrls, 
      suspiciousPatterns, 
      threatLevel, 
      recommendation 
    } = scanResults;

    return (
      <Surface style={styles.resultSurface}>
        <ScrollView style={styles.resultsContainer}>
          <View style={styles.threatHeader}>
            <MaterialCommunityIcons 
              name={isThreat ? "shield-alert" : "shield-check"} 
              size={48} 
              color={getThreatColor(threatLevel)} 
            />
            <Headline style={[styles.threatHeadline, { color: getThreatColor(threatLevel) }]}>
              {threatLevel === 'dangerous' ? 'Dangerous' : 
                threatLevel === 'suspicious' ? 'Suspicious' : 'Safe'}
            </Headline>
          </View>
          
          <Paragraph style={styles.recommendation}>{recommendation}</Paragraph>
          
          <Divider style={styles.divider} />
          
          {urls.length > 0 && (
            <>
              <Subheading style={styles.sectionTitle}>
                Detected URLs ({urls.length})
              </Subheading>
              {urls.map((url, index) => (
                <List.Item
                  key={`url-${index}`}
                  title={url}
                  left={props => 
                    <List.Icon 
                      {...props} 
                      icon={maliciousUrls.includes(url) ? "alert-circle" : "link"} 
                      color={maliciousUrls.includes(url) ? '#FF3B30' : '#007AFF'} 
                    />
                  }
                  titleNumberOfLines={3}
                />
              ))}
              <Divider style={styles.divider} />
            </>
          )}
          
          {suspiciousPatterns.length > 0 && (
            <>
              <Subheading style={styles.sectionTitle}>
                Suspicious Content Patterns ({suspiciousPatterns.length})
              </Subheading>
              {suspiciousPatterns.map((pattern, index) => (
                <List.Item
                  key={`pattern-${index}`}
                  title={pattern}
                  left={props => 
                    <List.Icon 
                      {...props} 
                      icon="alert-circle-outline"
                      color="#FF9500" 
                    />
                  }
                />
              ))}
              <Divider style={styles.divider} />
            </>
          )}
          
          <Subheading style={styles.sectionTitle}>Protection Guidelines</Subheading>
          <List.Item
            title="Verify sender through official channels"
            left={props => <List.Icon {...props} icon="check" />}
          />
          <List.Item
            title="Don't click links if uncertain about the source"
            left={props => <List.Icon {...props} icon="check" />}
          />
          <List.Item
            title="Contact the organization directly if unsure"
            left={props => <List.Icon {...props} icon="check" />}
          />
          <List.Item
            title="Check for suspicious language or urgency"
            left={props => <List.Icon {...props} icon="check" />}
          />
          <List.Item
            title="Report suspicious messages to relevant authorities"
            left={props => <List.Icon {...props} icon="check" />}
          />
        </ScrollView>
      </Surface>
    );
  };

  return (
    <View style={styles.container}>
      <Card style={styles.inputCard}>
        <Card.Title 
          title="SMS Phishing Scanner" 
          subtitle="Detect smishing threats in text messages"
          left={props => <MaterialCommunityIcons name="message-alert" size={30} color="#007AFF" />}
        />
        <Card.Content>
          <TextInput
            mode="outlined"
            label="Paste message text to scan"
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={5}
            style={styles.textInput}
          />
          
          {renderUrlList()}
          
          <Button 
            mode="contained" 
            onPress={handleScan} 
            style={styles.scanButton}
            loading={scanning}
            disabled={scanning || !message.trim()}
          >
            {scanning ? 'Scanning...' : 'Scan Message'}
          </Button>
          
          {!smsAvailable && (
            <Text style={styles.warning}>
              Note: SMS functionality is not available on this device.
            </Text>
          )}
        </Card.Content>
      </Card>
      
      {scanning ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Analyzing message for threats...</Text>
        </View>
      ) : (
        renderResults()
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F2F2F7',
  },
  inputCard: {
    marginBottom: 16,
    elevation: 2,
  },
  textInput: {
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  scanButton: {
    marginTop: 8,
    backgroundColor: '#007AFF',
  },
  urlCard: {
    marginBottom: 16,
    backgroundColor: '#F8F8F8',
  },
  urlChip: {
    margin: 4,
    backgroundColor: '#E1F5FE',
  },
  warning: {
    marginTop: 8,
    color: '#FF9500',
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#007AFF',
  },
  resultSurface: {
    flex: 1,
    borderRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  resultsContainer: {
    flex: 1,
    padding: 16,
  },
  threatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  threatHeadline: {
    marginLeft: 12,
    fontWeight: 'bold',
  },
  recommendation: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  divider: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
});

export default SmishingDetectionScreen;