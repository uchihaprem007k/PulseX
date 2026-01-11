import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { User, FitnessData, DailyFitnessData, WorkoutSession, Goal, Challenge, Achievement, Streak, CoachInsight, SleepData, WaterIntake, DailyNutrition, AppNotification } from '../types';
import { SafeStorage } from '../utils/safeStorage';
import { DateUtils } from '../utils/date';

interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Fitness Data
  todayFitness: DailyFitnessData | null;
  fitnessHistory: Map<string, DailyFitnessData>;
  weeklyStats: DailyFitnessData[];
  monthlyStats: DailyFitnessData[];

  // Workouts
  workouts: WorkoutSession[];
  activeWorkout: WorkoutSession | null;
  workoutPlans: any[];

  // Goals & Challenges
  goals: Goal[];
  challenges: Challenge[];
  achievements: Achievement[];
  streaks: Streak[];

  // Coach
  coachInsights: CoachInsight[];

  // Health Data
  sleepData: Map<string, SleepData>;
  waterIntake: Map<string, WaterIntake>;
  nutritionData: Map<string, DailyNutrition>;

  // Settings
  notifications: AppNotification[];
  googleFitAuthorized: boolean;
  lastSyncTime: number | null;

  // Actions - Auth
  setUser: (user: User | null) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  setLoading: (isLoading: boolean) => void;

  // Actions - Fitness
  setTodayFitness: (data: DailyFitnessData) => void;
  updateTodayFitness: (updates: Partial<DailyFitnessData>) => void;
  addFitnessHistory: (date: string, data: DailyFitnessData) => void;
  setWeeklyStats: (stats: DailyFitnessData[]) => void;
  setMonthlyStats: (stats: DailyFitnessData[]) => void;
  refreshFitnessData: () => Promise<void>;

  // Actions - Workouts
  addWorkout: (workout: WorkoutSession) => void;
  updateWorkout: (id: string, updates: Partial<WorkoutSession>) => void;
  deleteWorkout: (id: string) => void;
  setActiveWorkout: (workout: WorkoutSession | null) => void;
  setWorkoutPlans: (plans: any[]) => void;

  // Actions - Goals
  addGoal: (goal: Goal) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  completeGoal: (id: string) => void;

  // Actions - Challenges
  addChallenge: (challenge: Challenge) => void;
  joinChallenge: (challengeId: string, userId: string) => void;
  completeChallenge: (challengeId: string) => void;

  // Actions - Achievements
  unlockAchievement: (achievement: Achievement) => void;

  // Actions - Streaks
  updateStreak: (type: Streak['type'], date: string) => void;
  resetStreak: (type: Streak['type']) => void;

  // Actions - Coach
  addCoachInsight: (insight: CoachInsight) => void;
  dismissCoachInsight: (id: string) => void;
  clearCoachInsights: () => void;

  // Actions - Health
  setSleepData: (date: string, data: SleepData) => void;
  setWaterIntake: (date: string, data: WaterIntake) => void;
  addWaterEntry: (date: string, amount: number) => void;
  setNutritionData: (date: string, data: DailyNutrition) => void;
  addFoodLog: (date: string, food: any) => void;

  // Actions - Settings
  setNotifications: (notifications: AppNotification[]) => void;
  addNotification: (notification: AppNotification) => void;
  updateNotification: (id: string, updates: Partial<AppNotification>) => void;
  setGoogleFitAuthorized: (authorized: boolean) => void;
  setLastSyncTime: (time: number | null) => void;

  // Actions - Reset
  resetStore: () => void;
}

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  todayFitness: null,
  fitnessHistory: new Map<string, DailyFitnessData>(),
  weeklyStats: [],
  monthlyStats: [],
  workouts: [],
  activeWorkout: null,
  workoutPlans: [],
  goals: [],
  challenges: [],
  achievements: [],
  streaks: [
    { type: 'workouts' as const, current: 0, longest: 0, lastDate: '' },
    { type: 'dailyGoal' as const, current: 0, longest: 0, lastDate: '' },
    { type: 'logging' as const, current: 0, longest: 0, lastDate: '' },
  ],
  coachInsights: [],
  sleepData: new Map<string, SleepData>(),
  waterIntake: new Map<string, WaterIntake>(),
  nutritionData: new Map<string, DailyNutrition>(),
  notifications: [],
  googleFitAuthorized: false,
  lastSyncTime: null,
};

/**
 * Custom storage adapter that uses SafeStorage
 * Prevents hydration before storage is ready
 * Handles Maps and complex objects properly
 */
const createSafeStorageAdapter = () => {
  return {
    getItem: async (name: string): Promise<string | null> => {
      // Check if storage is ready before attempting read
      if (!SafeStorage.isReady()) {
        console.warn('Storage not ready, returning null for:', name);
        return null;
      }

      try {
        const value = await SafeStorage.getItem<any>(name);
        if (value === undefined || value === null) {
          return null;
        }
        return JSON.stringify(value);
      } catch (error) {
        console.error('Storage getItem error:', error);
        return null;
      }
    },
    setItem: async (name: string, value: string): Promise<void> => {
      // Check if storage is ready before attempting write
      if (!SafeStorage.isReady()) {
        console.warn('Storage not ready, skipping write for:', name);
        return;
      }

      try {
        const parsed = JSON.parse(value);
        await SafeStorage.setItem(name, parsed);
      } catch (error) {
        console.error('Storage setItem error:', error);
        // Don't throw - allow app to continue
      }
    },
    removeItem: async (name: string): Promise<void> => {
      if (!SafeStorage.isReady()) {
        return;
      }

      try {
        await SafeStorage.removeItem(name);
      } catch (error) {
        console.error('Storage removeItem error:', error);
      }
    },
  };
};

const safeStorage = createSafeStorageAdapter();

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Auth Actions
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      setLoading: (isLoading) => set({ isLoading }),

      // Fitness Actions
      setTodayFitness: (data) => set({ todayFitness: data }),
      updateTodayFitness: (updates) => {
        const current = get().todayFitness;
        if (current) {
          set({ todayFitness: { ...current, ...updates } });
        }
      },
      addFitnessHistory: (date, data) => {
        const history = new Map(get().fitnessHistory);
        history.set(date, data);
        set({ fitnessHistory: history });
      },
      setWeeklyStats: (stats) => set({ weeklyStats: stats }),
      setMonthlyStats: (stats) => set({ monthlyStats: stats }),
      refreshFitnessData: async () => {
        // This will be implemented to fetch from Google Fit
        set({ isLoading: true });
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        set({ isLoading: false });
      },

      // Workout Actions
      addWorkout: (workout) => {
        const workouts = [...get().workouts, workout];
        set({ workouts });
      },
      updateWorkout: (id, updates) => {
        const workouts = get().workouts.map(w =>
          w.id === id ? { ...w, ...updates } : w
        );
        set({ workouts });
      },
      deleteWorkout: (id) => {
        const workouts = get().workouts.filter(w => w.id !== id);
        set({ workouts });
      },
      setActiveWorkout: (workout) => set({ activeWorkout: workout }),
      setWorkoutPlans: (plans) => set({ workoutPlans: plans }),

      // Goal Actions
      addGoal: (goal) => {
        const goals = [...get().goals, goal];
        set({ goals });
      },
      updateGoal: (id, updates) => {
        const goals = get().goals.map(g =>
          g.id === id ? { ...g, ...updates } : g
        );
        set({ goals });
      },
      deleteGoal: (id) => {
        const goals = get().goals.filter(g => g.id !== id);
        set({ goals });
      },
      completeGoal: (id) => {
        const goals = get().goals.map(g =>
          g.id === id ? { ...g, completed: true, current: g.target } : g
        );
        set({ goals });
      },

      // Challenge Actions
      addChallenge: (challenge) => {
        const challenges = [...get().challenges, challenge];
        set({ challenges });
      },
      joinChallenge: (challengeId, userId) => {
        const challenges = get().challenges.map(c =>
          c.id === challengeId && !c.participants.includes(userId)
            ? { ...c, participants: [...c.participants, userId] }
            : c
        );
        set({ challenges });
      },
      completeChallenge: (challengeId) => {
        const challenges = get().challenges.map(c =>
          c.id === challengeId ? { ...c, completed: true } : c
        );
        set({ challenges });
      },

      // Achievement Actions
      unlockAchievement: (achievement) => {
        const achievements = get().achievements;
        if (!achievements.find(a => a.id === achievement.id)) {
          set({ achievements: [...achievements, { ...achievement, unlockedAt: Date.now() }] });
        }
      },

      // Streak Actions
      updateStreak: (type, date) => {
        const streaks = get().streaks.map(s => {
            if (s.type === type) {
              const today = DateUtils.today();
              const dateObj = typeof date === 'string' ? new Date(date) : date;
              const dateStr = DateUtils.formatDate(dateObj);
              const yesterday = new Date(dateObj);
              yesterday.setDate(yesterday.getDate() - 1);
              const yesterdayStr = DateUtils.formatDate(yesterday);
              const isYesterday = s.lastDate === yesterdayStr;

            if (s.lastDate === '') {
              return { ...s, current: 1, longest: 1, lastDate: dateStr };
            }
            if (isYesterday || s.lastDate === dateStr) {
              const newCurrent = s.lastDate === dateStr ? s.current : s.current + 1;
              return {
                ...s,
                current: newCurrent,
                longest: Math.max(s.longest, newCurrent),
                lastDate: dateStr,
              };
            }
            return { ...s, current: 1, longest: Math.max(s.longest, 1), lastDate: dateStr };
          }
          return s;
        });
        set({ streaks });
      },
      resetStreak: (type) => {
        const streaks = get().streaks.map(s =>
          s.type === type ? { ...s, current: 0, lastDate: '' } : s
        );
        set({ streaks });
      },

      // Coach Actions
      addCoachInsight: (insight) => {
        const insights = [insight, ...get().coachInsights].slice(0, 10); // Keep last 10
        set({ coachInsights: insights });
      },
      dismissCoachInsight: (id) => {
        const insights = get().coachInsights.map(i =>
          i.id === id ? { ...i, dismissed: true } : i
        );
        set({ coachInsights: insights });
      },
      clearCoachInsights: () => set({ coachInsights: [] }),

      // Health Actions
      setSleepData: (date, data) => {
        const sleepData = new Map(get().sleepData);
        sleepData.set(date, data);
        set({ sleepData });
      },
      setWaterIntake: (date, data) => {
        const waterIntake = new Map(get().waterIntake);
        waterIntake.set(date, data);
        set({ waterIntake });
      },
      addWaterEntry: (date, amount) => {
        const waterIntake = new Map(get().waterIntake);
        const existing = waterIntake.get(date);
        if (existing) {
          const entry = {
            id: `water_${Date.now()}`,
            amount,
            timestamp: Date.now(),
          };
          waterIntake.set(date, {
            ...existing,
            amount: existing.amount + amount,
            entries: [...existing.entries, entry],
          });
        } else {
          waterIntake.set(date, {
            date,
            amount,
            entries: [{
              id: `water_${Date.now()}`,
              amount,
              timestamp: Date.now(),
            }],
          });
        }
        set({ waterIntake });
      },
      setNutritionData: (date, data) => {
        const nutritionData = new Map(get().nutritionData);
        nutritionData.set(date, data);
        set({ nutritionData });
      },
      addFoodLog: (date, food) => {
        const nutritionData = new Map(get().nutritionData);
        const existing = nutritionData.get(date);
        if (existing) {
          nutritionData.set(date, {
            ...existing,
            foods: [...existing.foods, food],
            calories: existing.calories + food.calories,
            protein: existing.protein + food.protein,
            carbs: existing.carbs + food.carbs,
            fat: existing.fat + food.fat,
          });
        } else {
          nutritionData.set(date, {
            date,
            calories: food.calories,
            protein: food.protein,
            carbs: food.carbs,
            fat: food.fat,
            foods: [food],
          });
        }
        set({ nutritionData });
      },

      // Settings Actions
      setNotifications: (notifications) => set({ notifications }),
      addNotification: (notification) => {
        const notifications = [...get().notifications, notification];
        set({ notifications });
      },
      updateNotification: (id, updates) => {
        const notifications = get().notifications.map(n =>
          n.id === id ? { ...n, ...updates } : n
        );
        set({ notifications });
      },
      setGoogleFitAuthorized: (authorized) => set({ googleFitAuthorized: authorized }),
      setLastSyncTime: (time) => set({ lastSyncTime: time }),

      // Reset
      resetStore: async () => {
        if (SafeStorage.isReady()) {
          await SafeStorage.clear();
        }
        set(initialState);
      },
    }),
    {
      name: 'pulsex-storage',
      storage: createJSONStorage(() => safeStorage as any),
      partialize: (state) => {
        // Only persist serializable data
        // Maps are converted to objects for storage
        const fitnessHistoryObj: Record<string, DailyFitnessData> = {};
        state.fitnessHistory.forEach((value, key) => {
          fitnessHistoryObj[key] = value;
        });

        const sleepDataObj: Record<string, SleepData> = {};
        state.sleepData.forEach((value, key) => {
          sleepDataObj[key] = value;
        });

        const waterIntakeObj: Record<string, WaterIntake> = {};
        state.waterIntake.forEach((value, key) => {
          waterIntakeObj[key] = value;
        });

        const nutritionDataObj: Record<string, DailyNutrition> = {};
        state.nutritionData.forEach((value, key) => {
          nutritionDataObj[key] = value;
        });

        return {
          user: state.user,
          isAuthenticated: state.isAuthenticated,
          goals: state.goals,
          achievements: state.achievements,
          streaks: state.streaks,
          googleFitAuthorized: state.googleFitAuthorized,
          lastSyncTime: state.lastSyncTime,
          // Convert Maps to objects for storage
          fitnessHistory: fitnessHistoryObj,
          sleepData: sleepDataObj,
          waterIntake: waterIntakeObj,
          nutritionData: nutritionDataObj,
        };
      },
      // Merge function to restore Maps from objects
      merge: (persistedState: any, currentState: AppState) => {
        // Convert object back to Map for fitnessHistory
        if (persistedState?.fitnessHistory && typeof persistedState.fitnessHistory === 'object') {
          persistedState.fitnessHistory = new Map(Object.entries(persistedState.fitnessHistory));
        } else {
          persistedState.fitnessHistory = new Map();
        }

        // Convert object back to Map for sleepData
        if (persistedState?.sleepData && typeof persistedState.sleepData === 'object') {
          persistedState.sleepData = new Map(Object.entries(persistedState.sleepData));
        } else {
          persistedState.sleepData = new Map();
        }

        // Convert object back to Map for waterIntake
        if (persistedState?.waterIntake && typeof persistedState.waterIntake === 'object') {
          persistedState.waterIntake = new Map(Object.entries(persistedState.waterIntake));
        } else {
          persistedState.waterIntake = new Map();
        }

        // Convert object back to Map for nutritionData
        if (persistedState?.nutritionData && typeof persistedState.nutritionData === 'object') {
          persistedState.nutritionData = new Map(Object.entries(persistedState.nutritionData));
        } else {
          persistedState.nutritionData = new Map();
        }

        return {
          ...currentState,
          ...persistedState,
        };
      },
      // Use onRehydrateStorage to handle hydration completion
      // Note: The merge function already handles Map conversion, so this is just for logging
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.error('Store hydration error:', error);
          return;
        }
        
        if (state) {
          console.log('Store hydration completed successfully');
          // Maps are already converted by the merge function
          // This callback is just for side effects like logging
        }
      },
      // Don't skip hydration - let it happen naturally
      // Storage adapter will handle readiness checks
      skipHydration: false,
    }
  )
);

// Manual hydration function to call after storage is ready
// Since Zustand persist only hydrates once on mount, we manually read and update
export const hydrateStoreFromStorage = async () => {
  if (!SafeStorage.isReady()) {
    console.warn('Cannot hydrate: storage not ready');
    return;
  }

  try {
    // Read persisted data directly from storage
    const storedData = await SafeStorage.getItem<any>('pulsex-storage');
    
    if (storedData) {
      const currentState = useStore.getState();
      
      // Convert object Maps back to Map instances if needed
      const hydratedData = {
        ...storedData,
        fitnessHistory: storedData.fitnessHistory && typeof storedData.fitnessHistory === 'object' && !(storedData.fitnessHistory instanceof Map)
          ? new Map(Object.entries(storedData.fitnessHistory))
          : (storedData.fitnessHistory instanceof Map ? storedData.fitnessHistory : new Map()),
        sleepData: storedData.sleepData && typeof storedData.sleepData === 'object' && !(storedData.sleepData instanceof Map)
          ? new Map(Object.entries(storedData.sleepData))
          : (storedData.sleepData instanceof Map ? storedData.sleepData : new Map()),
        waterIntake: storedData.waterIntake && typeof storedData.waterIntake === 'object' && !(storedData.waterIntake instanceof Map)
          ? new Map(Object.entries(storedData.waterIntake))
          : (storedData.waterIntake instanceof Map ? storedData.waterIntake : new Map()),
        nutritionData: storedData.nutritionData && typeof storedData.nutritionData === 'object' && !(storedData.nutritionData instanceof Map)
          ? new Map(Object.entries(storedData.nutritionData))
          : (storedData.nutritionData instanceof Map ? storedData.nutritionData : new Map()),
      };

      // Merge hydrated data with current state (preserve non-persisted state)
      useStore.setState({
        ...currentState,
        ...hydratedData,
        // Don't override isLoading from persisted state - keep current
        isLoading: currentState.isLoading,
      });
      
      console.log('Store manually hydrated from storage');
    } else {
      console.log('No persisted data found - using initial state');
    }
  } catch (error) {
    console.error('Manual store hydration error:', error);
    // Don't throw - allow app to continue with initial state
  }
};
