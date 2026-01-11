export interface User {
  id: string;
  email?: string;
  displayName?: string;
  photoURL?: string;
  isGuest: boolean;
  createdAt: number;
  preferences: UserPreferences;
}

export interface UserPreferences {
  height: number; // cm
  weight: number; // kg
  age: number;
  gender: 'male' | 'female' | 'other';
  units: 'metric' | 'imperial';
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  notificationsEnabled: boolean;
  darkMode: 'light' | 'dark' | 'auto';
}

export interface FitnessData {
  steps: number;
  calories: number;
  distance: number; // meters
  activeMinutes: number;
  heartRate?: number;
  date: string; // YYYY-MM-DD
  timestamp: number;
}

export interface DailyFitnessData extends FitnessData {
  hourlySteps: HourlyData[];
  workouts: WorkoutSession[];
}

export interface HourlyData {
  hour: number;
  value: number;
  timestamp: number;
}

export interface WorkoutSession {
  id: string;
  type: WorkoutType;
  name: string;
  startTime: number;
  endTime?: number;
  duration: number; // seconds
  calories: number;
  exercises: ExerciseLog[];
}

export interface ExerciseLog {
  id: string;
  name: string;
  sets: SetLog[];
  restTime: number;
  notes?: string;
}

export interface SetLog {
  reps: number;
  weight?: number;
  duration?: number;
  completed: boolean;
}

export type WorkoutType =
  | 'strength'
  | 'cardio'
  | 'yoga'
  | 'hiit'
  | 'running'
  | 'cycling'
  | 'walking'
  | 'custom';

export interface WorkoutPlan {
  id: string;
  name: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // minutes
  category: 'home' | 'gym' | 'outdoor';
  equipment: string[];
  exercises: Exercise[];
  restDays: number[];
  image?: string;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  muscleGroups: string[];
  equipment: string[];
  sets: number;
  reps?: number;
  duration?: number; // seconds
  restTime: number;
  image?: string;
  videoUrl?: string;
}

export interface SleepData {
  date: string;
  startTime: number;
  endTime: number;
  duration: number; // minutes
  quality: 'poor' | 'fair' | 'good' | 'excellent';
  deepSleep: number; // minutes
  lightSleep: number; // minutes
  remSleep: number; // minutes
  awakeTime: number; // minutes
}

export interface WaterIntake {
  date: string;
  amount: number; // ml
  entries: WaterEntry[];
}

export interface WaterEntry {
  id: string;
  amount: number; // ml
  timestamp: number;
}

export interface FoodLog {
  id: string;
  name: string;
  calories: number;
  protein: number; // grams
  carbs: number; // grams
  fat: number; // grams
  timestamp: number;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export interface DailyNutrition {
  date: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  foods: FoodLog[];
}

export interface Goal {
  id: string;
  type: 'steps' | 'calories' | 'activeMinutes' | 'workouts' | 'water';
  target: number;
  current: number;
  period: 'daily' | 'weekly' | 'monthly';
  startDate: number;
  endDate?: number;
  completed: boolean;
}

export interface Challenge {
  id: string;
  name: string;
  description: string;
  type: 'steps' | 'workouts' | 'streak';
  target: number;
  reward: string;
  startDate: number;
  endDate: number;
  participants: string[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface Streak {
  type: 'workouts' | 'dailyGoal' | 'logging';
  current: number;
  longest: number;
  lastDate: string;
}

export interface CoachInsight {
  id: string;
  type: 'motivation' | 'warning' | 'suggestion' | 'achievement';
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high';
  timestamp: number;
  dismissed: boolean;
}

export interface AppNotification {
  id: string;
  type: 'workout' | 'hydration' | 'sleep' | 'inactivity' | 'goal';
  title: string;
  body: string;
  scheduledTime: number;
  enabled: boolean;
  repeat?: 'daily' | 'weekly';
}


