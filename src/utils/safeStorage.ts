/**
 * SafeStorage - Production-grade storage abstraction with error handling, validation, and recovery
 * 
 * Features:
 * - Storage initialization checks
 * - Key/value validation
 * - Automatic corruption recovery
 * - Storage versioning
 * - Fallback mechanisms
 * - Safe read/write operations
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage version for migration/corruption detection
const STORAGE_VERSION_KEY = '__storage_version__';
const CURRENT_STORAGE_VERSION = 1;

// Try to import MMKV, but gracefully handle if it's not available
let MMKV: any = null;
let mmkvInstance: any = null;
let storageReady = false;
let storageInitialized = false;

// Initialize storage safely
const initializeStorage = async (): Promise<boolean> => {
  if (storageInitialized) {
    return storageReady;
  }

  try {
    // Try MMKV first
    try {
      const MMKVModule = require('react-native-mmkv');
      MMKV = MMKVModule.MMKV;
      mmkvInstance = new MMKV({
        id: 'pulsex-storage',
        encryptionKey: 'pulsex-encryption-key-2024',
      });
      
      // Test write/read to ensure MMKV is ready
      mmkvInstance.set('__test__', 'ready');
      const testValue = mmkvInstance.getString('__test__');
      if (testValue === 'ready') {
        mmkvInstance.delete('__test__');
        storageReady = true;
        storageInitialized = true;
        return true;
      }
    } catch (mmkvError) {
      console.log('MMKV not available, using AsyncStorage fallback');
      MMKV = null;
      mmkvInstance = null;
    }

    // Fallback to AsyncStorage
    if (!mmkvInstance) {
      // Test AsyncStorage
      await AsyncStorage.setItem('__test__', 'ready');
      const testValue = await AsyncStorage.getItem('__test__');
      if (testValue === 'ready') {
        await AsyncStorage.removeItem('__test__');
        storageReady = true;
        storageInitialized = true;
        return true;
      }
    }

    storageInitialized = true;
    return false;
  } catch (error) {
    console.error('Storage initialization error:', error);
    storageInitialized = true;
    storageReady = false;
    return false;
  }
};

// Validate storage key
const validateKey = (key: string): boolean => {
  if (!key || typeof key !== 'string' || key.length === 0) {
    return false;
  }
  if (key.length > 100) {
    console.warn('Storage key is too long:', key);
    return false;
  }
  return true;
};

// Validate storage value
const validateValue = <T>(value: T): boolean => {
  if (value === undefined) {
    return false; // Don't allow undefined values
  }
  // Allow null, but log warning
  if (value === null) {
    console.warn('Storing null value - consider using removeItem instead');
  }
  return true;
};

// Check and migrate storage version
const checkStorageVersion = async (): Promise<boolean> => {
  try {
    const version = await SafeStorage.getItem<number>(STORAGE_VERSION_KEY);
    
    if (version === undefined || version < CURRENT_STORAGE_VERSION) {
      // Storage version mismatch - could indicate corruption or need migration
      console.log(`Storage version mismatch. Current: ${version}, Expected: ${CURRENT_STORAGE_VERSION}`);
      
      // For now, just update version
      // In production, you might want to migrate data here
      await SafeStorage.setItem(STORAGE_VERSION_KEY, CURRENT_STORAGE_VERSION);
    }
    
    return true;
  } catch (error) {
    console.error('Storage version check error:', error);
    return false;
  }
};

// Reset storage safely if corrupted
const resetStorage = async (): Promise<boolean> => {
  try {
    console.warn('Resetting corrupted storage...');
    
    if (mmkvInstance) {
      mmkvInstance.clearAll();
    } else {
      await AsyncStorage.clear();
    }
    
    // Re-initialize version
    await SafeStorage.setItem(STORAGE_VERSION_KEY, CURRENT_STORAGE_VERSION);
    
    return true;
  } catch (error) {
    console.error('Storage reset error:', error);
    return false;
  }
};

export const SafeStorage = {
  /**
   * Initialize storage - MUST be called before any other operations
   */
  initialize: async (): Promise<boolean> => {
    const initialized = await initializeStorage();
    if (initialized) {
      await checkStorageVersion();
    }
    return initialized;
  },

  /**
   * Check if storage is ready
   */
  isReady: (): boolean => {
    return storageReady && storageInitialized;
  },

  /**
   * Safe get item with error handling and validation
   */
  getItem: async <T>(key: string): Promise<T | undefined> => {
    if (!storageInitialized) {
      console.warn('Storage not initialized. Call SafeStorage.initialize() first.');
      return undefined;
    }

    if (!storageReady) {
      console.warn('Storage not ready. Returning undefined.');
      return undefined;
    }

    if (!validateKey(key)) {
      console.error('Invalid storage key:', key);
      return undefined;
    }

    try {
      let value: string | undefined;

      if (mmkvInstance) {
        value = mmkvInstance.getString(key);
      } else {
        value = await AsyncStorage.getItem(key) || undefined;
      }

      if (value === undefined || value === null) {
        return undefined;
      }

      // Parse JSON with error handling
      try {
        const parsed = JSON.parse(value);
        return parsed as T;
      } catch (parseError) {
        console.error(`Failed to parse storage value for key ${key}:`, parseError);
        // Corrupted data - remove it
        await SafeStorage.removeItem(key);
        return undefined;
      }
    } catch (error) {
      console.error(`Storage get error for key ${key}:`, error);
      return undefined;
    }
  },

  /**
   * Safe set item with validation and error handling
   */
  setItem: async <T>(key: string, value: T): Promise<boolean> => {
    if (!storageInitialized) {
      console.warn('Storage not initialized. Call SafeStorage.initialize() first.');
      return false;
    }

    if (!storageReady) {
      console.warn('Storage not ready. Cannot write.');
      return false;
    }

    if (!validateKey(key)) {
      console.error('Invalid storage key:', key);
      return false;
    }

    if (!validateValue(value)) {
      console.error('Invalid storage value for key:', key);
      return false;
    }

    try {
      const serialized = JSON.stringify(value);

      if (mmkvInstance) {
        mmkvInstance.set(key, serialized);
      } else {
        await AsyncStorage.setItem(key, serialized);
      }

      return true;
    } catch (error) {
      console.error(`Storage set error for key ${key}:`, error);
      
      // If storage is full or corrupted, try reset
      if (error instanceof Error && error.message.includes('full')) {
        console.error('Storage is full. Consider clearing unused data.');
      }
      
      return false;
    }
  },

  /**
   * Safe remove item
   */
  removeItem: async (key: string): Promise<boolean> => {
    if (!storageInitialized || !storageReady) {
      return false;
    }

    if (!validateKey(key)) {
      return false;
    }

    try {
      if (mmkvInstance) {
        mmkvInstance.delete(key);
      } else {
        await AsyncStorage.removeItem(key);
      }
      return true;
    } catch (error) {
      console.error(`Storage remove error for key ${key}:`, error);
      return false;
    }
  },

  /**
   * Safe clear all storage
   */
  clear: async (): Promise<boolean> => {
    if (!storageInitialized || !storageReady) {
      return false;
    }

    try {
      if (mmkvInstance) {
        mmkvInstance.clearAll();
      } else {
        await AsyncStorage.clear();
      }
      
      // Re-set version
      await SafeStorage.setItem(STORAGE_VERSION_KEY, CURRENT_STORAGE_VERSION);
      return true;
    } catch (error) {
      console.error('Storage clear error:', error);
      return false;
    }
  },

  /**
   * Check if key exists
   */
  hasItem: async (key: string): Promise<boolean> => {
    if (!storageInitialized || !storageReady) {
      return false;
    }

    if (!validateKey(key)) {
      return false;
    }

    try {
      if (mmkvInstance) {
        return mmkvInstance.contains(key);
      } else {
        const value = await AsyncStorage.getItem(key);
        return value !== null;
      }
    } catch (error) {
      console.error(`Storage has check error for key ${key}:`, error);
      return false;
    }
  },

  /**
   * Reset storage if corrupted (use with caution)
   */
  resetIfCorrupted: resetStorage,
};



