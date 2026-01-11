export const Formatters = {
  formatSteps: (steps: number): string => {
    if (steps >= 1000000) {
      return `${(steps / 1000000).toFixed(1)}M`;
    }
    if (steps >= 1000) {
      return `${(steps / 1000).toFixed(1)}k`;
    }
    return steps.toString();
  },

  formatCalories: (calories: number): string => {
    if (calories >= 1000) {
      return `${(calories / 1000).toFixed(1)}k`;
    }
    return Math.round(calories).toString();
  },

  formatDistance: (meters: number, units: 'metric' | 'imperial' = 'metric'): string => {
    if (units === 'imperial') {
      const miles = meters * 0.000621371;
      if (miles >= 1) {
        return `${miles.toFixed(2)} mi`;
      }
      const feet = meters * 3.28084;
      return `${Math.round(feet)} ft`;
    }
    if (meters >= 1000) {
      return `${(meters / 1000).toFixed(2)} km`;
    }
    return `${Math.round(meters)} m`;
  },

  formatDuration: (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    }
    return `${secs}s`;
  },

  formatDurationShort: (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${(seconds % 60).toString().padStart(2, '0')}`;
  },

  formatWeight: (kg: number, units: 'metric' | 'imperial' = 'metric'): string => {
    if (units === 'imperial') {
      const lbs = kg * 2.20462;
      return `${lbs.toFixed(1)} lbs`;
    }
    return `${kg.toFixed(1)} kg`;
  },

  formatHeight: (cm: number, units: 'metric' | 'imperial' = 'metric'): string => {
    if (units === 'imperial') {
      const totalInches = cm / 2.54;
      const feet = Math.floor(totalInches / 12);
      const inches = Math.round(totalInches % 12);
      return `${feet}'${inches}"`;
    }
    return `${cm} cm`;
  },

  formatWater: (ml: number): string => {
    if (ml >= 1000) {
      return `${(ml / 1000).toFixed(2)} L`;
    }
    return `${ml} ml`;
  },

  formatPercentage: (value: number, total: number): string => {
    if (total === 0) return '0%';
    const percentage = (value / total) * 100;
    return `${Math.round(percentage)}%`;
  },

  calculateBMI: (weight: number, height: number): number => {
    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
  },

  getBMICategory: (bmi: number): { label: string; color: string } => {
    if (bmi < 18.5) {
      return { label: 'Underweight', color: '#3b82f6' };
    }
    if (bmi < 25) {
      return { label: 'Normal', color: '#10b981' };
    }
    if (bmi < 30) {
      return { label: 'Overweight', color: '#f59e0b' };
    }
    return { label: 'Obese', color: '#ef4444' };
  },
};


