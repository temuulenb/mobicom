/**
 * MobicomApp - React Native Mobile Application
 * 
 * @format
 */

import * as React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useColorScheme,
  TouchableOpacity,
} from 'react-native';

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    backgroundColor: isDarkMode ? '#000000' : '#ffffff',
  };

  return (
    <SafeAreaView style={[styles.container, backgroundStyle]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={backgroundStyle}>
        <View style={styles.content}>
          <Text style={[styles.title, { color: isDarkMode ? '#ffffff' : '#333333' }]}>
            Welcome to MobicomApp
          </Text>
          <Text style={[styles.subtitle, { color: isDarkMode ? '#cccccc' : '#666666' }]}>
            Your React Native mobile application is ready!
          </Text>
          
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
          
          <View style={[styles.featuresContainer, { backgroundColor: isDarkMode ? '#1a1a1a' : '#f8f9fa' }]}>
            <Text style={[styles.featuresTitle, { color: isDarkMode ? '#ffffff' : '#333333' }]}>
              Features
            </Text>
            <View style={styles.featureItem}>
              <Text style={[styles.featureText, { color: isDarkMode ? '#cccccc' : '#555555' }]}>
                🚀 Cross-platform development
              </Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={[styles.featureText, { color: isDarkMode ? '#cccccc' : '#555555' }]}>
                ⚡ Native performance
              </Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={[styles.featureText, { color: isDarkMode ? '#cccccc' : '#555555' }]}>
                🔥 Hot reloading
              </Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={[styles.featureText, { color: isDarkMode ? '#cccccc' : '#555555' }]}>
                📱 iOS & Android support
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 40,
    textAlign: 'center',
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 40,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  featuresContainer: {
    width: '100%',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  featuresTitle: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  featureItem: {
    marginBottom: 12,
  },
  featureText: {
    fontSize: 16,
    lineHeight: 22,
  },
});

export default App;
