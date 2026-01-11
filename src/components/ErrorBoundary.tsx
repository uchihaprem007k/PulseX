/**
 * ErrorBoundary - Production-grade error boundary with recovery options
 * 
 * Features:
 * - Catches startup crashes
 * - Provides recovery options
 * - Logs readable error messages
 * - Shows user-friendly error UI
 * - Prevents app from showing blank screen
 */

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { SafeStorage } from '../utils/safeStorage';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  errorCount: number;
}

export class ErrorBoundary extends Component<Props, State> {
  private resetTimeout: NodeJS.Timeout | null = null;

  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorCount: 0,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error with context
    console.error('ErrorBoundary caught an error:', {
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      errorBoundary: true,
    });

    this.setState((prevState) => ({
      error,
      errorInfo,
      errorCount: prevState.errorCount + 1,
    }));

    // If error count is too high, prevent infinite loop
    if (this.state.errorCount >= 3) {
      console.error('Too many errors caught - preventing infinite loop');
    }
  }

  handleReset = async () => {
    try {
      // Clear error state
      this.setState({
        hasError: false,
        error: null,
        errorInfo: null,
      });

      // Call optional reset callback
      if (this.props.onReset) {
        this.props.onReset();
      }

      // Small delay to ensure state is cleared before re-render
      await new Promise(resolve => setTimeout(resolve, 100));
    } catch (resetError) {
      console.error('Error during reset:', resetError);
      // Still clear the error state even if reset callback fails
      this.setState({
        hasError: false,
        error: null,
        errorInfo: null,
      });
    }
  };

  handleClearStorage = async () => {
    try {
      if (SafeStorage.isReady()) {
        await SafeStorage.clear();
        console.log('Storage cleared due to error');
      }
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
    // Reset error state
    await this.handleReset();
  };

  componentWillUnmount() {
    if (this.resetTimeout) {
      clearTimeout(this.resetTimeout);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Prevent infinite error loops
      if (this.state.errorCount >= 3) {
        return (
          <View style={styles.container}>
            <View style={styles.content}>
              <Text style={styles.title}>⚠️ Critical Error</Text>
              <Text style={styles.message}>
                The app encountered multiple errors. Please restart the app.
              </Text>
              <TouchableOpacity
                style={[styles.button, styles.dangerButton]}
                onPress={this.handleClearStorage}
              >
                <Text style={styles.buttonText}>Clear Data & Restart</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      }

      return (
        <View style={styles.container}>
          <ScrollView 
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.title}>⚠️ Something went wrong</Text>
            <Text style={styles.message}>
              {this.getErrorMessage()}
            </Text>
            
            {__DEV__ && this.state.errorInfo && (
              <View style={styles.errorInfo}>
                <Text style={styles.errorInfoTitle}>Error Details:</Text>
                <Text style={styles.errorInfoText}>
                  {this.state.error?.message || 'Unknown error'}
                </Text>
                {Platform.OS === 'android' && (
                  <Text style={styles.errorInfoText}>
                    {this.state.errorInfo.componentStack?.slice(0, 500)}
                  </Text>
                )}
              </View>
            )}

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.button}
                onPress={this.handleReset}
              >
                <Text style={styles.buttonText}>Try Again</Text>
              </TouchableOpacity>
              
              {this.state.errorCount >= 2 && (
                <TouchableOpacity
                  style={[styles.button, styles.secondaryButton]}
                  onPress={this.handleClearStorage}
                >
                  <Text style={[styles.buttonText, styles.secondaryButtonText]}>
                    Reset App
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </ScrollView>
        </View>
      );
    }

    return this.props.children;
  }

  private getErrorMessage(): string {
    const error = this.state.error;
    if (!error) {
      return 'An unexpected error occurred. Please try again.';
    }

    // User-friendly error messages based on error type
    if (error.message.includes('Storage') || error.message.includes('MMKV') || error.message.includes('AsyncStorage')) {
      return 'There was a problem accessing app storage. The app will try to recover.';
    }

    if (error.message.includes('Network') || error.message.includes('fetch')) {
      return 'Network connection issue. Please check your internet connection.';
    }

    if (error.message.includes('Permission')) {
      return 'Permission error. Please grant the required permissions in settings.';
    }

    if (error.message.includes('Google Fit')) {
      return 'Google Fit connection issue. The app will continue with limited features.';
    }

    // Generic message for other errors
    return 'An error occurred. The app will try to recover automatically.';
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100%',
    paddingVertical: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    color: '#9ca3af',
    marginBottom: 24,
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 24,
  },
  errorInfo: {
    backgroundColor: '#1a1a1a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    width: '100%',
    maxHeight: 200,
  },
  errorInfoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ef4444',
    marginBottom: 8,
  },
  errorInfoText: {
    fontSize: 11,
    color: '#9ca3af',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    lineHeight: 16,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    gap: 12,
  },
  button: {
    backgroundColor: '#0ea5e9',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    minWidth: 200,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#6b7280',
  },
  dangerButton: {
    backgroundColor: '#ef4444',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#9ca3af',
  },
});
