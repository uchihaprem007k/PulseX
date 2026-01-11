/**
 * BootScreen - Loading screen shown during app bootstrap
 * Never shows a blank screen - always displays something
 */

import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BootstrapStep } from '../hooks/useAppBootstrap';

interface BootScreenProps {
  step?: BootstrapStep;
  error?: Error | null;
}

const getStepMessage = (step: BootstrapStep): string => {
  switch (step) {
    case BootstrapStep.INITIALIZING_STORAGE:
      return 'Initializing storage...';
    case BootstrapStep.HYDRATING_STATE:
      return 'Loading your data...';
    case BootstrapStep.REQUESTING_PERMISSIONS:
      return 'Checking permissions...';
    case BootstrapStep.INITIALIZING_GOOGLE_FIT:
      return 'Connecting to Google Fit...';
    case BootstrapStep.ERROR:
      return 'Preparing app...';
    default:
      return 'Loading PulseX...';
  }
};

export const BootScreen: React.FC<BootScreenProps> = ({ step = BootstrapStep.NOT_STARTED, error }) => {
  return (
    <LinearGradient
      colors={['#000000', '#111111', '#000000']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.logo}>PulseX</Text>
        
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#0ea5e9" />
        </View>

        <Text style={styles.message}>
          {error ? 'Preparing app...' : getStepMessage(step)}
        </Text>

        {error && __DEV__ && (
          <Text style={styles.errorText}>
            {error.message}
          </Text>
        )}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    fontSize: 48,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: -1,
    marginBottom: 32,
  },
  loaderContainer: {
    marginBottom: 24,
  },
  message: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 16,
  },
  errorText: {
    fontSize: 12,
    color: '#ef4444',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 20,
  },
});



