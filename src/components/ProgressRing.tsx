import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import { HapticFeedback } from '../utils/haptics';

interface ProgressRingProps {
  progress: number; // 0-1
  size?: number;
  strokeWidth?: number;
  color?: string;
  backgroundColor?: string;
  showPercentage?: boolean;
  label?: string;
  animated?: boolean;
  onComplete?: () => void;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  progress,
  size = 120,
  strokeWidth = 12,
  color = '#0ea5e9',
  backgroundColor = '#2a2a2a',
  showPercentage = false,
  label,
  animated = true,
  onComplete,
}) => {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const progressRef = useRef(0);

  useEffect(() => {
    const clampedProgress = Math.min(Math.max(progress, 0), 1);
    
    if (animated) {
      Animated.spring(animatedValue, {
        toValue: clampedProgress,
        useNativeDriver: false,
        tension: 50,
        friction: 7,
      }).start(() => {
        if (clampedProgress >= 1 && progressRef.current < 1 && onComplete) {
          HapticFeedback.success();
          onComplete();
        }
        progressRef.current = clampedProgress;
      });
    } else {
      animatedValue.setValue(clampedProgress);
    }
  }, [progress, animated, animatedValue, onComplete]);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  return (
    <View style={styles.container}>
      <Svg width={size} height={size} style={styles.svg}>
        <G rotation="-90" origin={`${center}, ${center}`}>
          {/* Background circle */}
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke={backgroundColor}
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress circle */}
          <AnimatedCircle
            cx={center}
            cy={center}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeLinecap="round"
            strokeDashoffset={animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [circumference, 0],
            })}
          />
        </G>
      </Svg>
      <View style={[styles.overlay, { width: size, height: size }]}>
        {showPercentage && (
          <Text
            style={[
              styles.percentage,
              {
                color,
                fontSize: size * 0.2,
              },
            ]}
          >
            {Math.round(progress * 100)}%
          </Text>
        )}
        {label && (
          <Text style={[styles.label, { fontSize: size * 0.1 }]}>
            {label}
          </Text>
        )}
      </View>
    </View>
  );
};

// Animated Circle component
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    transform: [{ rotate: '-90deg' }],
  },
  overlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentage: {
    fontWeight: '700',
  },
  label: {
    color: '#9ca3af',
    fontWeight: '500',
    marginTop: 4,
  },
});
