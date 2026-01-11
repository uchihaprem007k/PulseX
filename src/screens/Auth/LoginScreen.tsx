import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { AuthService } from '../../services/authService';
import { useStore } from '../../store';
import { HapticFeedback } from '../../utils/haptics';

type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  Main: undefined;
};

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const setUser = useStore(state => state.setUser);
  const setAuthenticated = useStore(state => state.setAuthenticated);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      HapticFeedback.medium();
      const user = await AuthService.signInWithGoogle();
      
      if (user) {
        setUser(user);
        setAuthenticated(true);
        HapticFeedback.success();
        // Navigation will be handled by App.tsx
      } else {
        HapticFeedback.error();
        Alert.alert('Error', 'Failed to sign in with Google');
      }
    } catch (error) {
      console.error('Google login error:', error);
      HapticFeedback.error();
      Alert.alert('Error', 'An error occurred during Google sign-in');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async () => {
    if (!email || !password) {
      Alert.alert('Validation', 'Please enter both email and password');
      return;
    }

    try {
      setLoading(true);
      HapticFeedback.medium();
      const user = await AuthService.signInWithEmail(email, password);
      
      if (user) {
        setUser(user);
        setAuthenticated(true);
        HapticFeedback.success();
      } else {
        HapticFeedback.error();
        Alert.alert('Error', 'Invalid email or password');
      }
    } catch (error) {
      console.error('Email login error:', error);
      HapticFeedback.error();
      Alert.alert('Error', 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestMode = async () => {
    try {
      setLoading(true);
      HapticFeedback.medium();
      const guestUser = await AuthService.signInAsGuest();
      setUser(guestUser);
      setAuthenticated(true);
      HapticFeedback.success();
    } catch (error) {
      console.error('Guest mode error:', error);
      HapticFeedback.error();
      Alert.alert('Error', 'Failed to enter guest mode');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <LinearGradient
        colors={['#000000', '#111111', '#1a1a1a']}
        style={styles.gradient}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.title}>PulseX</Text>
            <Text style={styles.subtitle}>Your Fitness Companion</Text>
          </View>

          <View style={styles.form}>
            <Input
              label="Email"
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />

            <Input
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              editable={!loading}
            />

            <Button
              title="Sign In"
              onPress={handleEmailLogin}
              loading={loading}
              fullWidth
              style={styles.button}
            />

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            <Button
              title="Continue with Google"
              onPress={handleGoogleLogin}
              variant="outline"
              loading={loading}
              fullWidth
              style={styles.button}
            />

            <Button
              title="Continue as Guest"
              onPress={handleGuestMode}
              variant="ghost"
              loading={loading}
              fullWidth
              style={styles.button}
            />

            <View style={styles.footer}>
              <Text style={styles.footerText}>Don't have an account? </Text>
              <Text
                style={styles.footerLink}
                onPress={() => navigation.navigate('Signup')}
              >
                Sign Up
              </Text>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  title: {
    fontSize: 48,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
    fontWeight: '500',
  },
  form: {
    width: '100%',
  },
  button: {
    marginBottom: 12,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#2a2a2a',
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 14,
    color: '#9ca3af',
  },
  footerLink: {
    fontSize: 14,
    color: '#0ea5e9',
    fontWeight: '600',
  },
});


