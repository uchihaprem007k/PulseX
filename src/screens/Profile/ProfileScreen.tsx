import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { useStore } from '../../store';
import { AuthService } from '../../services/authService';
import { HapticFeedback } from '../../utils/haptics';
import { Formatters } from '../../utils/formatters';

export const ProfileScreen: React.FC = () => {
  const user = useStore(state => state.user);
  const setUser = useStore(state => state.setUser);
  const setAuthenticated = useStore(state => state.setAuthenticated);
  const resetStore = useStore(state => state.resetStore);
  const googleFitAuthorized = useStore(state => state.googleFitAuthorized);

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              HapticFeedback.medium();
              await AuthService.signOut();
              setUser(null);
              setAuthenticated(false);
              resetStore();
              HapticFeedback.success();
            } catch (error) {
              console.error('Sign out error:', error);
              HapticFeedback.error();
              Alert.alert('Error', 'Failed to sign out');
            }
          },
        },
      ]
    );
  };

  const preferences = user?.preferences || {
    height: 170,
    weight: 70,
    age: 25,
    gender: 'other',
    units: 'metric',
    activityLevel: 'moderate',
    notificationsEnabled: true,
    darkMode: 'auto',
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#000000', '#111111']}
        style={styles.header}
      >
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.displayName?.charAt(0).toUpperCase() || 'U'}
            </Text>
          </View>
          <Text style={styles.name}>{user?.displayName || 'User'}</Text>
          {user?.email && (
            <Text style={styles.email}>{user.email}</Text>
          )}
          {user?.isGuest && (
            <View style={styles.guestBadge}>
              <Text style={styles.guestBadgeText}>Guest Mode</Text>
            </View>
          )}
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Card variant="glass" style={styles.section}>
          <Text style={styles.sectionTitle}>Profile Information</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Height</Text>
            <Text style={styles.infoValue}>
              {Formatters.formatHeight(preferences.height, preferences.units)}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Weight</Text>
            <Text style={styles.infoValue}>
              {Formatters.formatWeight(preferences.weight, preferences.units)}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Age</Text>
            <Text style={styles.infoValue}>{preferences.age} years</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Gender</Text>
            <Text style={styles.infoValue}>
              {preferences.gender.charAt(0).toUpperCase() + preferences.gender.slice(1)}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>BMI</Text>
            <Text style={styles.infoValue}>
              {Formatters.calculateBMI(preferences.weight, preferences.height).toFixed(1)}
            </Text>
          </View>
        </Card>

        <Card variant="glass" style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Units</Text>
              <Text style={styles.settingDescription}>
                {preferences.units === 'metric' ? 'Metric (kg, cm)' : 'Imperial (lbs, ft)'}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.settingValue}
              onPress={() => {
                HapticFeedback.light();
                // Handle unit toggle
              }}
            >
              <Text style={styles.settingValueText}>
                {preferences.units === 'metric' ? 'Metric' : 'Imperial'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Google Fit</Text>
              <Text style={styles.settingDescription}>
                {googleFitAuthorized ? 'Connected' : 'Not connected'}
              </Text>
            </View>
            <Switch
              value={googleFitAuthorized}
              onValueChange={() => {
                HapticFeedback.light();
                // Handle Google Fit toggle
              }}
              trackColor={{ false: '#2a2a2a', true: '#0ea5e9' }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Notifications</Text>
              <Text style={styles.settingDescription}>
                Enable workout and health reminders
              </Text>
            </View>
            <Switch
              value={preferences.notificationsEnabled}
              onValueChange={() => {
                HapticFeedback.light();
                // Handle notifications toggle
              }}
              trackColor={{ false: '#2a2a2a', true: '#0ea5e9' }}
              thumbColor="#fff"
            />
          </View>
        </Card>

        <Card variant="glass" style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              HapticFeedback.light();
              // Navigate to edit profile
            }}
          >
            <Text style={styles.menuItemText}>Edit Profile</Text>
            <Text style={styles.menuItemIcon}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              HapticFeedback.light();
              // Navigate to data export
            }}
          >
            <Text style={styles.menuItemText}>Export Data</Text>
            <Text style={styles.menuItemIcon}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              HapticFeedback.light();
              // Navigate to privacy
            }}
          >
            <Text style={styles.menuItemText}>Privacy & Security</Text>
            <Text style={styles.menuItemIcon}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              HapticFeedback.light();
              // Navigate to help
            }}
          >
            <Text style={styles.menuItemText}>Help & Support</Text>
            <Text style={styles.menuItemIcon}>→</Text>
          </TouchableOpacity>
        </Card>

        <Button
          title={user?.isGuest ? 'Create Account' : 'Sign Out'}
          onPress={handleSignOut}
          variant="outline"
          fullWidth
          style={styles.signOutButton}
        />

        <Text style={styles.version}>Version 1.0.0</Text>
      </ScrollView>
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
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  profileSection: {
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#0ea5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: '700',
    color: '#fff',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 12,
  },
  guestBadge: {
    backgroundColor: '#f59e0b20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  guestBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#f59e0b',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 10,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  infoLabel: {
    fontSize: 16,
    color: '#9ca3af',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 12,
    color: '#9ca3af',
  },
  settingValue: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#2a2a2a',
  },
  settingValueText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  menuItemText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  menuItemIcon: {
    fontSize: 18,
    color: '#9ca3af',
  },
  signOutButton: {
    marginTop: 20,
    marginBottom: 20,
  },
  version: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 20,
  },
});


