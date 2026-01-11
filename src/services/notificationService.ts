import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { AppNotification } from '../types';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export class NotificationService {
  private static permissionRequestInProgress = false;

  /**
   * Request notification permissions with guards and timeout
   */
  static async requestPermissions(): Promise<boolean> {
    // Prevent concurrent permission requests
    if (this.permissionRequestInProgress) {
      console.log('Notification permission request already in progress');
      return false;
    }

    this.permissionRequestInProgress = true;

    try {
      // Check existing status first (fast, non-blocking)
      const checkPromise = Notifications.getPermissionsAsync();
      const timeoutPromise = new Promise<{ status: string }>((resolve) =>
        setTimeout(() => resolve({ status: 'undetermined' }), 2000)
      );
      
      const { status: existingStatus } = await Promise.race([checkPromise, timeoutPromise]);
      let finalStatus = existingStatus;

      // Only request if not already granted
      if (existingStatus !== 'granted') {
        const requestPromise = Notifications.requestPermissionsAsync();
        const requestTimeoutPromise = new Promise<{ status: string }>((resolve) =>
          setTimeout(() => resolve({ status: existingStatus }), 5000)
        );
        
        const result = await Promise.race([requestPromise, requestTimeoutPromise]);
        finalStatus = result.status;
      }

      // Set up Android notification channels (non-blocking, with error handling)
      if (Platform.OS === 'android' && finalStatus === 'granted') {
        try {
          // Use Promise.allSettled to handle partial failures gracefully
          await Promise.allSettled([
            Notifications.setNotificationChannelAsync('default', {
              name: 'Default',
              importance: Notifications.AndroidImportance.MAX,
              vibrationPattern: [0, 250, 250, 250],
              lightColor: '#FF231F7C',
              sound: 'default',
            }).catch(() => {}),

            Notifications.setNotificationChannelAsync('workouts', {
              name: 'Workout Reminders',
              importance: Notifications.AndroidImportance.HIGH,
              vibrationPattern: [0, 250, 250, 250],
              lightColor: '#0EA5E9',
              sound: 'default',
            }).catch(() => {}),

            Notifications.setNotificationChannelAsync('hydration', {
              name: 'Hydration Reminders',
              importance: Notifications.AndroidImportance.HIGH,
              vibrationPattern: [0, 250],
              lightColor: '#06B6D4',
              sound: 'default',
            }).catch(() => {}),

            Notifications.setNotificationChannelAsync('sleep', {
              name: 'Sleep Reminders',
              importance: Notifications.AndroidImportance.LOW,
              vibrationPattern: [0, 250],
              lightColor: '#6366F1',
              sound: 'default',
            }).catch(() => {}),
          ]);
        } catch (channelError) {
          console.error('Error setting notification channels:', channelError);
          // Don't fail the entire permission request if channels fail
        }
      }

      return finalStatus === 'granted';
    } catch (error) {
      console.error('Notification permission error:', error);
      return false;
    } finally {
      this.permissionRequestInProgress = false;
    }
  }

  static async scheduleWorkoutReminder(hour: number, minute: number = 0): Promise<string | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        console.warn('Notification permissions not granted');
        return null;
      }

      const trigger = {
        hour,
        minute,
        repeats: true,
      };

      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: '💪 Time for a Workout!',
          body: 'You set a workout reminder. Let\'s get moving!',
          sound: 'default',
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger,
      });

      return identifier;
    } catch (error) {
      console.error('Schedule workout reminder error:', error);
      return null;
    }
  }

  static async scheduleHydrationReminder(intervalMinutes: number = 60): Promise<string | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return null;
      }

      const trigger = {
        seconds: intervalMinutes * 60,
        repeats: true,
      };

      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: '💧 Stay Hydrated!',
          body: 'Don\'t forget to drink water.',
          sound: 'default',
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger,
      });

      return identifier;
    } catch (error) {
      console.error('Schedule hydration reminder error:', error);
      return null;
    }
  }

  static async scheduleSleepReminder(hour: number, minute: number = 0): Promise<string | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return null;
      }

      const trigger = {
        hour,
        minute,
        repeats: true,
      };

      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: '😴 Time to Wind Down',
          body: 'Getting enough sleep is essential for recovery.',
          sound: 'default',
          priority: Notifications.AndroidNotificationPriority.LOW,
        },
        trigger,
      });

      return identifier;
    } catch (error) {
      console.error('Schedule sleep reminder error:', error);
      return null;
    }
  }

  static async scheduleInactivityAlert(hours: number): Promise<string | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return null;
      }

      const trigger = {
        seconds: hours * 3600,
      };

      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: '🚶 Time to Move!',
          body: `You haven't been active for ${hours} hours. Take a walk!`,
          sound: 'default',
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger,
      });

      return identifier;
    } catch (error) {
      console.error('Schedule inactivity alert error:', error);
      return null;
    }
  }

  static async scheduleGoalReminder(goalType: string, target: number): Promise<string | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return null;
      }

      // Schedule reminder at end of day if goal not met
      const trigger = {
        hour: 20,
        minute: 0,
        repeats: true,
      };

      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: '🎯 Check Your Progress',
          body: `You're ${target} ${goalType} away from your daily goal!`,
          sound: 'default',
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger,
      });

      return identifier;
    } catch (error) {
      console.error('Schedule goal reminder error:', error);
      return null;
    }
  }

  static async cancelNotification(identifier: string): Promise<void> {
    try {
      await Notifications.cancelScheduledNotificationAsync(identifier);
    } catch (error) {
      console.error('Cancel notification error:', error);
    }
  }

  static async cancelAllNotifications(): Promise<void> {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Cancel all notifications error:', error);
    }
  }

  static async getAllScheduledNotifications(): Promise<Notifications.NotificationRequest[]> {
    try {
      return await Notifications.getAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Get scheduled notifications error:', error);
      return [];
    }
  }

  static async sendImmediateNotification(
    title: string,
    body: string,
    data?: any
  ): Promise<void> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return;
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data,
          sound: 'default',
        },
        trigger: null, // Immediate
      });
    } catch (error) {
      console.error('Send immediate notification error:', error);
    }
  }
}
