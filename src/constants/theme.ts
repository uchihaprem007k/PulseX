import { Appearance } from 'react-native';

export type ColorScheme = 'light' | 'dark' | 'auto';

export const getSystemColorScheme = (): 'light' | 'dark' => {
  return Appearance.getColorScheme() || 'dark';
};

export const lightTheme = {
  background: '#ffffff',
  surface: '#f5f5f5',
  card: '#ffffff',
  text: '#000000',
  textSecondary: '#6b7280',
  border: '#e5e5e5',
  primary: '#0ea5e9',
  secondary: '#d946ef',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  shadow: 'rgba(0, 0, 0, 0.1)',
};

export const darkTheme = {
  background: '#000000',
  surface: '#111111',
  card: '#1a1a1a',
  text: '#ffffff',
  textSecondary: '#9ca3af',
  border: '#2a2a2a',
  primary: '#0ea5e9',
  secondary: '#d946ef',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  shadow: 'rgba(0, 0, 0, 0.5)',
};

export const gradients = {
  primary: ['#0ea5e9', '#0284c7'],
  secondary: ['#d946ef', '#c026d3'],
  success: ['#10b981', '#059669'],
  warning: ['#f59e0b', '#d97706'],
  sunset: ['#f97316', '#ef4444', '#ec4899'],
  ocean: ['#06b6d4', '#3b82f6', '#6366f1'],
  forest: ['#10b981', '#059669', '#047857'],
  purple: ['#8b5cf6', '#7c3aed', '#6d28d9'],
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
} as const;

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 36,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodyBold: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  caption: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  small: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
} as const;

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
} as const;

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;


