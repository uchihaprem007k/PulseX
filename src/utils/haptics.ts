import { Platform, Vibration } from 'react-native';

// Try to import haptic feedback, but gracefully handle if it's not available (e.g., in Expo Go)
let Haptics: any = null;
try {
  Haptics = require('react-native-haptic-feedback');
} catch (e) {
  // Module not available - will use fallback
  Haptics = null;
}

const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

// Fallback vibration function
const vibrate = (pattern?: number | number[]) => {
  if (Platform.OS === 'android' && Vibration.vibrate) {
    Vibration.vibrate(pattern || 50);
  }
};

export const HapticFeedback = {
  light: () => {
    try {
      if (Haptics) {
        Haptics.trigger('impactLight', options);
      } else {
        vibrate(10);
      }
    } catch (e) {
      // Silently fail - haptics are non-critical
    }
  },

  medium: () => {
    try {
      if (Haptics) {
        Haptics.trigger('impactMedium', options);
      } else {
        vibrate(20);
      }
    } catch (e) {
      // Silently fail
    }
  },

  heavy: () => {
    try {
      if (Haptics) {
        Haptics.trigger('impactHeavy', options);
      } else {
        vibrate(30);
      }
    } catch (e) {
      // Silently fail
    }
  },

  success: () => {
    try {
      if (Haptics) {
        Haptics.trigger('notificationSuccess', options);
      } else {
        vibrate([0, 50, 100, 50]);
      }
    } catch (e) {
      // Silently fail
    }
  },

  warning: () => {
    try {
      if (Haptics) {
        Haptics.trigger('notificationWarning', options);
      } else {
        vibrate([0, 50, 50, 50]);
      }
    } catch (e) {
      // Silently fail
    }
  },

  error: () => {
    try {
      if (Haptics) {
        Haptics.trigger('notificationError', options);
      } else {
        vibrate([0, 100, 50, 100]);
      }
    } catch (e) {
      // Silently fail
    }
  },

  selection: () => {
    try {
      if (Haptics) {
        Haptics.trigger('selection', options);
      } else {
        vibrate(10);
      }
    } catch (e) {
      // Silently fail
    }
  },
};
