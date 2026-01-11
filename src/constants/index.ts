import { Platform } from 'react-native';

export const IS_IOS = Platform.OS === 'ios';
export const IS_ANDROID = Platform.OS === 'android';

export const STORAGE_KEYS = {
  USER: 'user',
  FITNESS_DATA: 'fitness_data',
  WORKOUTS: 'workouts',
  GOALS: 'goals',
  PREFERENCES: 'preferences',
  AUTH_TOKEN: 'auth_token',
  GUEST_MODE: 'guest_mode',
} as const;

export const GOOGLE_FIT_SCOPES = [
  'https://www.googleapis.com/auth/fitness.activity.read',
  'https://www.googleapis.com/auth/fitness.activity.write',
  'https://www.googleapis.com/auth/fitness.body.read',
  'https://www.googleapis.com/auth/fitness.body.write',
  'https://www.googleapis.com/auth/fitness.location.read',
  'https://www.googleapis.com/auth/fitness.location.write',
  'https://www.googleapis.com/auth/fitness.heart_rate.read',
  'https://www.googleapis.com/auth/fitness.sleep.read',
];

export const DEFAULT_GOALS = {
  steps: 10000,
  calories: 2000,
  activeMinutes: 30,
  water: 2000, // ml
} as const;

export const WORKOUT_DIFFICULTY = {
  beginner: { color: '#10b981', label: 'Beginner' },
  intermediate: { color: '#f59e0b', label: 'Intermediate' },
  advanced: { color: '#ef4444', label: 'Advanced' },
} as const;

export const MUSCLE_GROUPS = [
  'chest',
  'back',
  'shoulders',
  'arms',
  'legs',
  'core',
  'full-body',
  'cardio',
] as const;

export const EQUIPMENT_OPTIONS = [
  'none',
  'dumbbells',
  'barbell',
  'kettlebell',
  'resistance-bands',
  'pull-up-bar',
  'yoga-mat',
  'medicine-ball',
  'trx',
] as const;

export const ACHIEVEMENTS = [
  {
    id: 'first_steps',
    name: 'First Steps',
    description: 'Log your first 1000 steps',
    icon: '👣',
    rarity: 'common' as const,
  },
  {
    id: 'week_warrior',
    name: 'Week Warrior',
    description: 'Complete 7 workouts in a week',
    icon: '💪',
    rarity: 'rare' as const,
  },
  {
    id: 'hydrated',
    name: 'Well Hydrated',
    description: 'Drink 2L of water for 7 days straight',
    icon: '💧',
    rarity: 'common' as const,
  },
  {
    id: 'streak_master',
    name: 'Streak Master',
    description: 'Maintain a 30-day workout streak',
    icon: '🔥',
    rarity: 'epic' as const,
  },
  {
    id: 'calorie_crusher',
    name: 'Calorie Crusher',
    description: 'Burn 5000 calories in a single day',
    icon: '⚡',
    rarity: 'legendary' as const,
  },
] as const;

export const NOTIFICATION_TIMES = {
  morning: { hour: 8, minute: 0 },
  afternoon: { hour: 14, minute: 0 },
  evening: { hour: 18, minute: 0 },
  night: { hour: 22, minute: 0 },
} as const;


