import * as React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import Button from '../components/Button';

const HomeScreen: React.FC = () => {
  const handleGetStarted = () => {
    console.log('Get Started pressed');
    // Add navigation logic here
  };

  const handleLearnMore = () => {
    console.log('Learn More pressed');
    // Add navigation logic here
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.title}>Welcome to MobicomApp</Text>
          <Text style={styles.subtitle}>
            Your React Native mobile application is ready to go!
          </Text>
          
          <View style={styles.buttonContainer}>
            <Button
              title="Get Started"
              onPress={handleGetStarted}
              variant="primary"
              style={styles.button}
            />
            <Button
              title="Learn More"
              onPress={handleLearnMore}
              variant="outline"
              style={styles.button}
            />
          </View>
          
          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>Features</Text>
            <View style={styles.featureItem}>
              <Text style={styles.featureText}>🚀 Cross-platform development</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureText}>⚡ Native performance</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureText}>🔥 Hot reloading</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureText}>📱 iOS & Android support</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollContent: {
    flexGrow: 1,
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
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 40,
  },
  button: {
    marginBottom: 15,
  },
  featuresContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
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
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  featureItem: {
    marginBottom: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 22,
  },
});

export default HomeScreen;
