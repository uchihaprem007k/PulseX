import { FitnessData, DailyFitnessData, WorkoutSession, SleepData, WaterIntake, FoodLog, DailyNutrition } from '../types';
import { DateUtils } from '../utils/date';

export class MockDataService {
  private static generateRandom(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static generateDailyFitnessData(date: string): DailyFitnessData {
    const steps = this.generateRandom(5000, 15000);
    const calories = Math.round(steps * 0.04 + this.generateRandom(200, 800));
    const distance = Math.round(steps * 0.75);
    const activeMinutes = this.generateRandom(20, 120);
    const heartRate = this.generateRandom(60, 100);

    const hourlySteps: { hour: number; value: number; timestamp: number }[] = [];
    for (let hour = 6; hour <= 22; hour++) {
      hourlySteps.push({
        hour,
        value: this.generateRandom(200, 1500),
        timestamp: new Date(date).setHours(hour, 0, 0, 0),
      });
    }

    return {
      steps,
      calories,
      distance,
      activeMinutes,
      heartRate,
      date,
      timestamp: new Date(date).getTime(),
      hourlySteps,
      workouts: [],
    };
  }

  static generateFitnessDataForRange(days: number): Map<string, DailyFitnessData> {
    const data = new Map<string, DailyFitnessData>();
    const today = new Date();

    for (let i = 0; i < days; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = DateUtils.formatDate(date);
      data.set(dateStr, this.generateDailyFitnessData(dateStr));
    }

    return data;
  }

  static generateWorkoutSession(date: string, type: string): WorkoutSession {
    const exercises = [
      { id: '1', name: 'Push-ups', sets: [{ reps: 20, completed: true }, { reps: 20, completed: true }, { reps: 15, completed: true }], restTime: 60 },
      { id: '2', name: 'Squats', sets: [{ reps: 25, completed: true }, { reps: 25, completed: true }, { reps: 20, completed: true }], restTime: 60 },
      { id: '3', name: 'Plank', sets: [{ reps: 0, duration: 60, completed: true }, { reps: 0, duration: 60, completed: true }], restTime: 90 },
    ];

    const startTime = new Date(date).setHours(this.generateRandom(7, 19), this.generateRandom(0, 59), 0, 0);
    const duration = this.generateRandom(20, 60) * 60;
    const calories = Math.round(duration * 0.15);

    return {
      id: `workout_${Date.now()}_${Math.random()}`,
      type: type as any,
      name: `${type} Workout`,
      startTime,
      endTime: startTime + duration * 1000,
      duration,
      calories,
      exercises,
    };
  }

  static generateSleepData(date: string): SleepData {
    const bedTime = new Date(date);
    bedTime.setHours(22, this.generateRandom(0, 30), 0, 0);

    const wakeTime = new Date(date);
    wakeTime.setDate(wakeTime.getDate() + 1);
    wakeTime.setHours(this.generateRandom(6, 8), this.generateRandom(0, 30), 0, 0);

    const duration = (wakeTime.getTime() - bedTime.getTime()) / 60000;
    const deepSleep = Math.round(duration * 0.2);
    const remSleep = Math.round(duration * 0.25);
    const lightSleep = Math.round(duration * 0.45);
    const awakeTime = Math.round(duration * 0.1);

    const qualities: SleepData['quality'][] = ['poor', 'fair', 'good', 'excellent'];
    const quality = qualities[Math.floor(Math.random() * qualities.length)];

    return {
      date,
      startTime: bedTime.getTime(),
      endTime: wakeTime.getTime(),
      duration: Math.round(duration),
      quality,
      deepSleep,
      remSleep,
      lightSleep,
      awakeTime,
    };
  }

  static generateWaterIntake(date: string): WaterIntake {
    const entries = [];
    const totalAmount = this.generateRandom(1500, 3000);
    let remaining = totalAmount;

    for (let i = 0; i < this.generateRandom(5, 12); i++) {
      const amount = Math.min(this.generateRandom(150, 500), remaining);
      if (amount <= 0) break;

      const hour = this.generateRandom(6, 22);
      const minute = this.generateRandom(0, 59);
      const timestamp = new Date(date).setHours(hour, minute, 0, 0);

      entries.push({
        id: `water_${i}_${timestamp}`,
        amount,
        timestamp,
      });

      remaining -= amount;
    }

    return {
      date,
      amount: totalAmount - remaining,
      entries,
    };
  }

  static generateFoodLog(date: string): FoodLog[] {
    const meals: FoodLog['mealType'][] = ['breakfast', 'lunch', 'dinner', 'snack'];
    const foods = [
      { name: 'Oatmeal', calories: 300, protein: 10, carbs: 55, fat: 5 },
      { name: 'Grilled Chicken', calories: 250, protein: 40, carbs: 0, fat: 10 },
      { name: 'Salmon', calories: 350, protein: 35, carbs: 0, fat: 20 },
      { name: 'Rice', calories: 200, protein: 4, carbs: 45, fat: 0.5 },
      { name: 'Banana', calories: 100, protein: 1, carbs: 25, fat: 0 },
      { name: 'Apple', calories: 80, protein: 0.5, carbs: 20, fat: 0 },
    ];

    const logs: FoodLog[] = [];
    meals.forEach((mealType, index) => {
      const food = foods[Math.floor(Math.random() * foods.length)];
      const hour = [8, 13, 19, 15][index];
      const timestamp = new Date(date).setHours(hour, this.generateRandom(0, 59), 0, 0);

      logs.push({
        id: `food_${date}_${index}_${timestamp}`,
        name: food.name,
        calories: food.calories,
        protein: food.protein,
        carbs: food.carbs,
        fat: food.fat,
        timestamp,
        mealType,
      });
    });

    return logs;
  }

  static generateDailyNutrition(date: string): DailyNutrition {
    const foods = this.generateFoodLog(date);
    const calories = foods.reduce((sum, f) => sum + f.calories, 0);
    const protein = foods.reduce((sum, f) => sum + f.protein, 0);
    const carbs = foods.reduce((sum, f) => sum + f.carbs, 0);
    const fat = foods.reduce((sum, f) => sum + f.fat, 0);

    return {
      date,
      calories,
      protein,
      carbs,
      fat,
      foods,
    };
  }

  static generateFitnessHistory(days: number): Map<string, DailyFitnessData> {
    return this.generateFitnessDataForRange(days);
  }
}
