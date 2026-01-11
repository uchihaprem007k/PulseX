/**
 * App.tsx - Main app entry point with SAFE, ORDERED bootstrap sequence
 * 
 * Bootstrap order:
 * 1. Storage initialized FIRST
 * 2. State hydrated (via Zustand persist)
 * 3. Permissions requested
 * 4. Google Fit initialized
 * 5. UI rendered
 */

import React, { useState, useCallback } from 'react';
import { StatusBar, Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ErrorBoundary } from './src/components/ErrorBoundary';
import { AppNavigator } from './src/navigation/AppNavigator';
import { BootScreen } from './src/components/BootScreen';
import { useAppBootstrap, setGlobalBootstrapReady, BootstrapStep } from './src/hooks/useAppBootstrap';
import { useStore } from './src/store';

const App: React.FC = () => {
  const [appReady, setAppReady] = useState(false);
  
  // Get loading state from store (for AppNavigator)
  const setLoading = useStore(state => state.setLoading);

  // Handle bootstrap completion
  const handleBootstrapComplete = useCallback(() => {
    setGlobalBootstrapReady(true);
    setAppReady(true);
    setLoading(false);
  }, [setLoading]);

  // Run bootstrap sequence
  const bootstrapState = useAppBootstrap(handleBootstrapComplete);

  // Show boot screen until app is ready
  if (!appReady) {
    return (
      <ErrorBoundary>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <SafeAreaProvider>
            <StatusBar
              barStyle="light-content"
              backgroundColor="#000000"
              translucent={Platform.OS === 'android'}
            />
            <BootScreen 
              step={bootstrapState.step} 
              error={bootstrapState.error}
            />
          </SafeAreaProvider>
        </GestureHandlerRootView>
      </ErrorBoundary>
    );
  }

  // App is ready - render main UI
  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <StatusBar
            barStyle="light-content"
            backgroundColor="#000000"
            translucent={Platform.OS === 'android'}
          />
          <AppNavigator />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
};

export default App;
