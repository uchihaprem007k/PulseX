import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ProgressRing } from '../../components/ProgressRing';
import { StatsCard } from '../../components/StatsCard';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { LoadingSkeleton, DashboardSkeleton } from '../../components/LoadingSkeleton';
import { useStore } from '../../store';
import { GoogleFitService } from '../../services/googleFitService';
import { Formatters } from '../../utils/formatters';
import { DateUtils } from '../../utils/date';
import { HapticFeedback } from '../../utils/haptics';
import { DEFAULT_GOALS } from '../../constants';

const { width } = Dimensions.get('window');
const HEADER_MAX_HEIGHT = 280;
const HEADER_MIN_HEIGHT = 100;
const SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

type RootStackParamList = {
  Dashboard: undefined;
  Workouts: undefined;
  Profile: undefined;
};

type DashboardScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Dashboard'>;

export const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<DashboardScreenNavigationProp>();
  const scrollY = useRef(new Animated.Value(0)).current;
  const [refreshing, setRefreshing] = useState(false);
  
  const todayFitness = useStore(state => state.todayFitness);
  const setTodayFitness = useStore(state => state.setTodayFitness);
  const user = useStore(state => state.user);
  const isLoading = useStore(state => state.isLoading);
  const setLoading = useStore(state => state.setLoading);
  const googleFitAuthorized = useStore(state => state.googleFitAuthorized);
  const setGoogleFitAuthorized = useStore(state => state.setGoogleFitAuthorized);

  useEffect(() => {
    // Only load data after app is fully initialized
    // This prevents race conditions with storage and permissions
    const timer = setTimeout(() => {
      loadFitnessData();
      checkGoogleFitAuth();
    }, 500); // Small delay to ensure bootstrap is complete

    return () => clearTimeout(timer);
  }, []);

  const checkGoogleFitAuth = async () => {
    const authorized = await GoogleFitService.isAuthorizedStatus();
    setGoogleFitAuthorized(authorized);
  };

  const loadFitnessData = async () => {
    try {
      setLoading(true);
      const data = await GoogleFitService.getTodayFitnessData();
      setTodayFitness(data);
    } catch (error) {
      console.error('Error loading fitness data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    HapticFeedback.light();
    await loadFitnessData();
    setRefreshing(false);
  };

  const handleAuthorizeGoogleFit = async () => {
    try {
      HapticFeedback.medium();
      const authorized = await GoogleFitService.authorize();
      setGoogleFitAuthorized(authorized);
      
      if (authorized) {
        HapticFeedback.success();
        await loadFitnessData();
      } else {
        HapticFeedback.error();
      }
    } catch (error) {
      console.error('Google Fit authorization error:', error);
      HapticFeedback.error();
    }
  };

  const headerHeight = scrollY.interpolate({
    inputRange: [0, SCROLL_DISTANCE],
    outputRange: [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT],
    extrapolate: 'clamp',
  });

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, SCROLL_DISTANCE / 2, SCROLL_DISTANCE],
    outputRange: [1, 0.5, 0],
    extrapolate: 'clamp',
  });

  const stepsProgress = todayFitness
    ? Math.min(todayFitness.steps / DEFAULT_GOALS.steps, 1)
    : 0;
  const caloriesProgress = todayFitness
    ? Math.min(todayFitness.calories / DEFAULT_GOALS.calories, 1)
    : 0;
  const activeMinutesProgress = todayFitness
    ? Math.min(todayFitness.activeMinutes / DEFAULT_GOALS.activeMinutes, 1)
    : 0;

  if (isLoading && !todayFitness) {
    return (
      <View style={styles.container}>
        <DashboardSkeleton />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.header,
          {
            height: headerHeight,
            opacity: headerOpacity,
          },
        ]}
      >
        <LinearGradient
          colors={['#0ea5e9', '#0284c7', '#0369a1']}
          style={styles.headerGradient}
        >
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.greeting}>Hello, {user?.displayName || 'User'}! 👋</Text>
              <Text style={styles.date}>{DateUtils.formatDate(new Date(), 'EEEE, MMMM d')}</Text>
            </View>
            {!googleFitAuthorized && (
              <Button
                title="Connect Google Fit"
                onPress={handleAuthorizeGoogleFit}
                size="small"
                variant="outline"
              />
            )}
          </View>
        </LinearGradient>
      </Animated.View>

      <Animated.ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#0ea5e9"
          />
        }
      >
        <View style={styles.ringsContainer}>
          <View style={styles.ringRow}>
            <View style={styles.ringItem}>
              <ProgressRing
                progress={stepsProgress}
                size={100}
                color="#0ea5e9"
                label="Steps"
                showPercentage
                animated
              />
              <Text style={styles.ringValue}>
                {todayFitness ? Formatters.formatSteps(todayFitness.steps) : '0'}
              </Text>
              <Text style={styles.ringTarget}>
                Goal: {Formatters.formatSteps(DEFAULT_GOALS.steps)}
              </Text>
            </View>

            <View style={styles.ringItem}>
              <ProgressRing
                progress={caloriesProgress}
                size={100}
                color="#10b981"
                label="Calories"
                showPercentage
                animated
              />
              <Text style={styles.ringValue}>
                {todayFitness ? Formatters.formatCalories(todayFitness.calories) : '0'}
              </Text>
              <Text style={styles.ringTarget}>
                Goal: {Formatters.formatCalories(DEFAULT_GOALS.calories)}
              </Text>
            </View>

            <View style={styles.ringItem}>
              <ProgressRing
                progress={activeMinutesProgress}
                size={100}
                color="#d946ef"
                label="Active"
                showPercentage
                animated
              />
              <Text style={styles.ringValue}>
                {todayFitness ? `${todayFitness.activeMinutes}m` : '0m'}
              </Text>
              <Text style={styles.ringTarget}>
                Goal: {DEFAULT_GOALS.activeMinutes}m
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <StatsCard
            title="Distance"
            value={todayFitness ? Formatters.formatDistance(todayFitness.distance, user?.preferences.units || 'metric') : '0 km'}
            subtitle="Today"
            gradient={['#06b6d4', '#3b82f6']}
            onPress={() => {}}
          />

          {todayFitness?.heartRate && (
            <StatsCard
              title="Heart Rate"
              value={`${todayFitness.heartRate} bpm`}
              subtitle="Average"
              gradient={['#ef4444', '#ec4899']}
              onPress={() => {}}
            />
          )}

          <StatsCard
            title="Workouts"
            value={todayFitness?.workouts?.length || 0}
            subtitle="Completed today"
            gradient={['#f97316', '#f59e0b']}
            onPress={() => navigation.navigate('Workouts')}
          />
        </View>

        <Card variant="glass" style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <Button
              title="Start Workout"
              onPress={() => navigation.navigate('Workouts')}
              variant="primary"
              size="medium"
              style={styles.actionButton}
            />
            <Button
              title="Log Water"
              onPress={() => {}}
              variant="outline"
              size="medium"
              style={styles.actionButton}
            />
            <Button
              title="View Goals"
              onPress={() => {}}
              variant="outline"
              size="medium"
              style={styles.actionButton}
            />
          </View>
        </Card>
      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    overflow: 'hidden',
  },
  headerGradient: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    justifyContent: 'flex-end',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: HEADER_MAX_HEIGHT,
    paddingBottom: 100,
  },
  ringsContainer: {
    padding: 20,
  },
  ringRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  ringItem: {
    alignItems: 'center',
  },
  ringValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginTop: 8,
  },
  ringTarget: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
  statsContainer: {
    paddingHorizontal: 20,
  },
  quickActions: {
    margin: 20,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 16,
  },
  actionsGrid: {
    gap: 12,
  },
  actionButton: {
    width: '100%',
  },
});
