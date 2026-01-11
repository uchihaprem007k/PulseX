import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { HapticFeedback } from '../utils/haptics';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'glass' | 'gradient';
  onPress?: () => void;
  style?: ViewStyle;
  gradientColors?: string[];
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  onPress,
  style,
  gradientColors = ['#1a1a1a', '#111111'],
}) => {
  const cardStyle = [styles.card, styles[variant], style];

  const handlePress = () => {
    if (onPress) {
      HapticFeedback.light();
      onPress();
    }
  };

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.9}
        style={cardStyle}
      >
        {variant === 'glass' ? (
          <BlurView intensity={80} style={styles.blur}>
            {children}
          </BlurView>
        ) : variant === 'gradient' ? (
          <LinearGradient
            colors={gradientColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}
          >
            {children}
          </LinearGradient>
        ) : (
          children
        )}
      </TouchableOpacity>
    );
  }

  return (
    <View style={cardStyle}>
      {variant === 'glass' ? (
        <BlurView intensity={80} style={styles.blur}>
          {children}
        </BlurView>
      ) : variant === 'gradient' ? (
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          {children}
        </LinearGradient>
      ) : (
        children
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  default: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  glass: {
    backgroundColor: 'rgba(26, 26, 26, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    padding: 20,
  },
  gradient: {
    padding: 20,
    borderRadius: 20,
  },
  blur: {
    padding: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
});


