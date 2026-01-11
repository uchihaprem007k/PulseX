/**
 * StorageService - Legacy wrapper around SafeStorage for backward compatibility
 * All new code should use SafeStorage directly
 */

import { SafeStorage } from './safeStorage';

// Legacy StorageService wrapper - delegates to SafeStorage
// IMPORTANT: Storage must be initialized before use via SafeStorage.initialize()
export const StorageService = {
  get: async <T>(key: string): Promise<T | undefined> => {
    // SafeStorage handles all validation and error cases
    return SafeStorage.getItem<T>(key);
  },

  set: async <T>(key: string, value: T): Promise<void> => {
    // SafeStorage returns boolean, but legacy code expects void
    await SafeStorage.setItem(key, value);
  },

  remove: async (key: string): Promise<void> => {
    await SafeStorage.removeItem(key);
  },

  clear: async (): Promise<void> => {
    await SafeStorage.clear();
  },

  has: async (key: string): Promise<boolean> => {
    return SafeStorage.hasItem(key);
  },
};

// Export SafeStorage as the primary storage interface
export { SafeStorage };
