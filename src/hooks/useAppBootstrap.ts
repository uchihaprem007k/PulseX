/**
 * useAppBootstrap - Centralized app initialization hook
 * 
 * Ensures proper startup sequence:
 * 1. Initialize storage FIRST
 * 2. Hydrate state (after storage ready)
 * 3. Request permissions (after state hydrated)
 * 4. Initialize Google Fit (after permissions)
 * 5. Mark app as ready
 */

import { useState, useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import { SafeStorage } from '../utils/safeStorage';
import { AuthService } from '../services/authService';
import { GoogleFitService } from '../services/googleFitService';
import { NotificationService } from '../services/notificationService';
import { configureGoogleSignIn } from '../services/authService';
import { hydrateStoreFromStorage } from '../store';

export interface BootstrapState {
  isReady: boolean;
  isLoading: boolean;
  error: Error | null;
  step: BootstrapStep;
}

export enum BootstrapStep {
  NOT_STARTED = 'NOT_STARTED',
  INITIALIZING_STORAGE = 'INITIALIZING_STORAGE',
  HYDRATING_STATE = 'HYDRATING_STATE',
  REQUESTING_PERMISSIONS = 'REQUESTING_PERMISSIONS',
  INITIALIZING_GOOGLE_FIT = 'INITIALIZING_GOOGLE_FIT',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR',
}

const BOOTSTRAP_TIMEOUT = 10000; // 10 seconds max for bootstrap

export const useAppBootstrap = (onComplete: () => void) => {
  const [state, setState] = useState<BootstrapState>({
    isReady: false,
    isLoading: true,
    error: null,
    step: BootstrapStep.NOT_STARTED,
  });

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    bootstrap();

    return () => {
      mountedRef.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const updateState = (updates: Partial<BootstrapState>) => {
    if (mountedRef.current) {
      setState(prev => ({ ...prev, ...updates }));
    }
  };

  const bootstrap = async () => {
    try {
      // Set timeout to prevent hanging
      timeoutRef.current = setTimeout(() => {
        if (!state.isReady && mountedRef.current) {
          console.warn('Bootstrap timeout - proceeding anyway');
          updateState({
            step: BootstrapStep.ERROR,
            error: new Error('Bootstrap timeout'),
            isLoading: false,
          });
          // Continue anyway - don't block app
          setTimeout(() => {
            if (mountedRef.current) {
              updateState({ isReady: true, isLoading: false });
              onComplete();
            }
          }, 100);
        }
      }, BOOTSTRAP_TIMEOUT);

      // STEP 1: Initialize Storage
      updateState({ step: BootstrapStep.INITIALIZING_STORAGE });
      const storageReady = await SafeStorage.initialize();
      
      if (!storageReady) {
        console.warn('Storage initialization failed - app may have limited functionality');
        // Continue anyway - some features won't work
      }

      // STEP 2: Hydrate State from storage (after storage is ready)
      updateState({ step: BootstrapStep.HYDRATING_STATE });
      if (storageReady) {
        try {
          // Manually hydrate store now that storage is ready
          await hydrateStoreFromStorage();
          // Give store a moment to settle
          await new Promise(resolve => setTimeout(resolve, 100));
        } catch (error) {
          console.error('Store hydration error:', error);
          // Continue with default state
        }
      }

      // STEP 3: Configure Google Sign-In (non-blocking)
      try {
        configureGoogleSignIn();
      } catch (e) {
        console.log('Google Sign-In config skipped:', e);
      }

      // STEP 4: Check for existing user session (with timeout)
      try {
        const userCheckPromise = AuthService.getCurrentUser();
        const timeoutPromise = new Promise<null>((resolve) => 
          setTimeout(() => resolve(null), 3000)
        );
        const currentUser = await Promise.race([userCheckPromise, timeoutPromise]);
        
        // User will be set in store by AuthService
        if (currentUser) {
          console.log('User session found');
        }
      } catch (e) {
        console.log('User check skipped:', e);
      }

      // STEP 5: Request Permissions (non-blocking, after state is hydrated)
      updateState({ step: BootstrapStep.REQUESTING_PERMISSIONS });
      
      // Request notification permissions (with timeout)
      try {
        await Promise.race([
          NotificationService.requestPermissions(),
          new Promise(resolve => setTimeout(resolve, 2000))
        ]);
      } catch (e) {
        console.log('Notification permissions skipped:', e);
      }

      // STEP 6: Initialize Google Fit (Android only, after permissions)
      if (Platform.OS === 'android') {
        updateState({ step: BootstrapStep.INITIALIZING_GOOGLE_FIT });
        
        try {
          // Check if already authorized (with timeout)
          const fitCheckPromise = GoogleFitService.isAuthorizedStatus();
          const fitTimeoutPromise = new Promise<boolean>((resolve) => 
            setTimeout(() => resolve(false), 2000)
          );
          const authorized = await Promise.race([fitCheckPromise, fitTimeoutPromise]);
          
          if (authorized) {
            // Sync data in background (don't await - non-blocking)
            GoogleFitService.syncData().catch(() => {
              // Silent fail - don't block app
            });
          }
        } catch (e) {
          console.log('Google Fit check skipped:', e);
        }
      }

      // Clear timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }

      // Bootstrap complete
      updateState({ 
        step: BootstrapStep.COMPLETE,
        isReady: true,
        isLoading: false,
        error: null,
      });

      // Notify completion
      onComplete();

    } catch (error) {
      console.error('Bootstrap error:', error);
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }

      // Even on error, allow app to continue
      updateState({
        step: BootstrapStep.ERROR,
        error: error instanceof Error ? error : new Error('Unknown bootstrap error'),
        isLoading: false,
      });

      // Proceed anyway after a delay
      setTimeout(() => {
        if (mountedRef.current) {
          updateState({ isReady: true });
          onComplete();
        }
      }, 500);
    }
  };

  return state;
};

// Global bootstrap state for components that need it
let globalBootstrapReady = false;

export const setGlobalBootstrapReady = (ready: boolean) => {
  globalBootstrapReady = ready;
};

export const isAppReady = () => globalBootstrapReady;

