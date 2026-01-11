import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';
import { useStore } from '../../store';
import { HapticFeedback } from '../../utils/haptics';
import { WORKOUT_DIFFICULTY } from '../../constants';

type RootStackParamList = {
  WorkoutList: undefined;
  WorkoutDetail: { workoutId: string };
};

type WorkoutListScreenNavigationProp = StackNavigationProp<RootStackParamList, 'WorkoutList'>;

interface WorkoutPlan {
  id: string;
  name: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
  category: 'home' | 'gym' | 'outdoor';
  image?: string;
}

const MOCK_WORKOUTS: WorkoutPlan[] = [
  {
    id: '1',
    name: 'Full Body Beginner',
    description: 'Perfect for starting your fitness journey',
    difficulty: 'beginner',
    duration: 30,
    category: 'home',
  },
  {
    id: '2',
    name: 'HIIT Cardio Blast',
    description: 'High intensity interval training for maximum results',
    difficulty: 'intermediate',
    duration: 20,
    category: 'home',
  },
  {
    id: '3',
    name: 'Strength Builder',
    description: 'Build muscle and strength with this comprehensive plan',
    difficulty: 'advanced',
    duration: 45,
    category: 'gym',
  },
  {
    id: '4',
    name: 'Yoga Flow',
    description: 'Improve flexibility and mental clarity',
    difficulty: 'beginner',
    duration: 40,
    category: 'home',
  },
];

export const WorkoutListScreen: React.FC = () => {
  const navigation = useNavigation<WorkoutListScreenNavigationProp>();
  const [workouts] = useState<WorkoutPlan[]>(MOCK_WORKOUTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'home', label: 'Home' },
    { id: 'gym', label: 'Gym' },
    { id: 'outdoor', label: 'Outdoor' },
  ];

  const difficulties = [
    { id: 'all', label: 'All' },
    { id: 'beginner', label: 'Beginner' },
    { id: 'intermediate', label: 'Intermediate' },
    { id: 'advanced', label: 'Advanced' },
  ];

  const filteredWorkouts = workouts.filter(workout => {
    const categoryMatch = selectedCategory === 'all' || workout.category === selectedCategory;
    const difficultyMatch = selectedDifficulty === 'all' || workout.difficulty === selectedDifficulty;
    return categoryMatch && difficultyMatch;
  });

  const handleWorkoutPress = (workoutId: string) => {
    HapticFeedback.medium();
    // navigation.navigate('WorkoutDetail', { workoutId });
  };

  const renderWorkoutCard = ({ item }: { item: WorkoutPlan }) => {
    const difficulty = WORKOUT_DIFFICULTY[item.difficulty];

    return (
      <Card
        variant="glass"
        onPress={() => handleWorkoutPress(item.id)}
        style={styles.workoutCard}
      >
        <View style={styles.workoutHeader}>
          <View style={styles.workoutInfo}>
            <Text style={styles.workoutName}>{item.name}</Text>
            <Text style={styles.workoutDescription}>{item.description}</Text>
            <View style={styles.workoutMeta}>
              <View
                style={[
                  styles.difficultyBadge,
                  { backgroundColor: difficulty.color + '20' },
                ]}
              >
                <Text
                  style={[styles.difficultyText, { color: difficulty.color }]}
                >
                  {difficulty.label}
                </Text>
              </View>
              <Text style={styles.duration}>{item.duration} min</Text>
            </View>
          </View>
        </View>
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#000000', '#111111']}
        style={styles.header}
      >
        <Text style={styles.title}>Workouts</Text>
        <Text style={styles.subtitle}>Choose your training plan</Text>
      </LinearGradient>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {categories.map(category => (
          <TouchableOpacity
            key={category.id}
            onPress={() => {
              HapticFeedback.light();
              setSelectedCategory(category.id);
            }}
            style={[
              styles.filterChip,
              selectedCategory === category.id && styles.filterChipActive,
            ]}
          >
            <Text
              style={[
                styles.filterChipText,
                selectedCategory === category.id && styles.filterChipTextActive,
              ]}
            >
              {category.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {difficulties.map(difficulty => (
          <TouchableOpacity
            key={difficulty.id}
            onPress={() => {
              HapticFeedback.light();
              setSelectedDifficulty(difficulty.id);
            }}
            style={[
              styles.filterChip,
              selectedDifficulty === difficulty.id && styles.filterChipActive,
            ]}
          >
            <Text
              style={[
                styles.filterChipText,
                selectedDifficulty === difficulty.id && styles.filterChipTextActive,
              ]}
            >
              {difficulty.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredWorkouts}
        renderItem={renderWorkoutCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No workouts found</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
  },
  filterContainer: {
    maxHeight: 50,
    marginVertical: 12,
  },
  filterContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  filterChipActive: {
    backgroundColor: '#0ea5e9',
    borderColor: '#0ea5e9',
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9ca3af',
  },
  filterChipTextActive: {
    color: '#fff',
  },
  listContent: {
    padding: 20,
    paddingTop: 0,
  },
  workoutCard: {
    marginBottom: 16,
  },
  workoutHeader: {
    flexDirection: 'row',
  },
  workoutInfo: {
    flex: 1,
  },
  workoutName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  workoutDescription: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 12,
  },
  workoutMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
  },
  duration: {
    fontSize: 14,
    color: '#9ca3af',
    fontWeight: '500',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#9ca3af',
  },
});


