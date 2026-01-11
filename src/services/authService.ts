import { Platform } from 'react-native';
import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, signInWithCredential, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut as firebaseSignOut, updateProfile, sendPasswordResetEmail, User as FirebaseUser } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, updateDoc, collection } from 'firebase/firestore';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { User, UserPreferences } from '../types';
import { StorageService } from '../utils/storage';
import { STORAGE_KEYS } from '../constants';

// Complete auth session for Google Sign-In
WebBrowser.maybeCompleteAuthSession();

// Firebase config - Replace with your Firebase config
// Set to null or empty to disable Firebase (app will use guest mode)
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || "your-api-key",
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || "your-project.firebaseapp.com",
  projectId: process.env.FIREBASE_PROJECT_ID || "your-project-id",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "your-project.appspot.com",
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: process.env.FIREBASE_APP_ID || "your-app-id"
};

// Initialize Firebase only if config is valid
let app: FirebaseApp | null = null;
let auth: ReturnType<typeof getAuth> | null = null;
let db: ReturnType<typeof getFirestore> | null = null;

const isFirebaseConfigured = () => {
  return firebaseConfig.apiKey !== "your-api-key" && 
         firebaseConfig.projectId !== "your-project-id";
};

try {
  if (isFirebaseConfigured() && getApps().length === 0) {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  } else if (getApps().length > 0) {
    app = getApps()[0];
    auth = getAuth(app);
    db = getFirestore(app);
  }
} catch (error) {
  console.warn('Firebase initialization skipped:', error);
  // App will work in guest mode without Firebase
}

export const configureGoogleSignIn = () => {
  // Google Sign-In is configured via expo-auth-session
  // Add your Google OAuth client ID in app.json or environment variables
};

export class AuthService {
  static async signInWithGoogle(): Promise<User | null> {
    try {
      // For now, return null - implement Google Sign-In with expo-auth-session
      // This requires proper OAuth client ID configuration
      console.log('Google Sign-In requires Firebase and OAuth configuration');
      return null;

      // Implementation for Google Sign-In with Firebase
      // This will be implemented once Firebase is configured
      // For now, return null to allow app to run with guest mode

      // TODO: Implement Google Sign-In once Firebase is configured
      // Placeholder implementation
    } catch (error: any) {
      console.error('Google Sign-In error:', error);
      
      if (error.code === 'SIGN_IN_CANCELLED') {
        console.log('User cancelled the login flow');
      } else if (error.code === 'IN_PROGRESS') {
        console.log('Sign in is in progress');
      } else if (error.code === 'PLAY_SERVICES_NOT_AVAILABLE') {
        console.log('Play services not available or outdated');
      }

      return null;
    }
  }

  static async signInWithEmail(email: string, password: string): Promise<User | null> {
    try {
      if (!auth || !isFirebaseConfigured()) {
        console.log('Firebase not configured. Please use Guest Mode.');
        return null;
      }

      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      if (!firebaseUser) {
        throw new Error('Failed to sign in with email');
      }

      // Get user data from Firestore
      if (!db) return null;
      const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
      
      if (!userDoc.exists()) {
        throw new Error('User profile not found');
      }

      const userData = userDoc.data() as User;
      
      // Update last login
      await updateDoc(doc(db, 'users', firebaseUser.uid), {
        lastLoginAt: Date.now(),
      });

      await StorageService.set(STORAGE_KEYS.USER, userData);

      return userData;
    } catch (error) {
      console.error('Email Sign-In error:', error);
      return null;
    }
  }

  static async signUpWithEmail(
    email: string,
    password: string,
    displayName: string
  ): Promise<User | null> {
    try {
      if (!auth || !isFirebaseConfigured()) {
        console.log('Firebase not configured. Please configure Firebase to use email sign-up.');
        return null;
      }

      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      if (!firebaseUser) {
        throw new Error('Failed to create account');
      }

      // Update display name
      await updateProfile(firebaseUser, { displayName });

      // Create user profile
      const defaultPreferences: UserPreferences = {
        height: 170,
        weight: 70,
        age: 25,
        gender: 'other',
        units: 'metric',
        activityLevel: 'moderate',
        notificationsEnabled: true,
        darkMode: 'auto',
      };

      const userData: User = {
        id: firebaseUser.uid,
        email: firebaseUser.email || undefined,
        displayName: displayName,
        photoURL: firebaseUser.photoURL || undefined,
        isGuest: false,
        createdAt: Date.now(),
        preferences: defaultPreferences,
      };

      if (db) {
        await setDoc(doc(db, 'users', firebaseUser.uid), userData);
      }
      
      await StorageService.set(STORAGE_KEYS.USER, userData);

      return userData;
    } catch (error) {
      console.error('Email Sign-Up error:', error);
      return null;
    }
  }

  static async signInAsGuest(): Promise<User> {
    try {
      const guestId = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      const defaultPreferences: UserPreferences = {
        height: 170,
        weight: 70,
        age: 25,
        gender: 'other',
        units: 'metric',
        activityLevel: 'moderate',
        notificationsEnabled: false,
        darkMode: 'auto',
      };

      const guestUser: User = {
        id: guestId,
        isGuest: true,
        createdAt: Date.now(),
        preferences: defaultPreferences,
      };

      await StorageService.set(STORAGE_KEYS.USER, guestUser);
      await StorageService.set(STORAGE_KEYS.GUEST_MODE, true);

      return guestUser;
    } catch (error) {
      console.error('Guest sign-in error:', error);
      throw error;
    }
  }

  static async signOut(): Promise<void> {
    try {
      const user = await StorageService.get<User>(STORAGE_KEYS.USER);
      
      if (user?.isGuest) {
        // Clear guest data
        await StorageService.remove(STORAGE_KEYS.USER);
        await StorageService.remove(STORAGE_KEYS.GUEST_MODE);
      } else {
        // Sign out from Firebase
        if (auth && auth.currentUser) {
          await firebaseSignOut(auth);
        }
        
        // Clear local storage
        await StorageService.remove(STORAGE_KEYS.USER);
        await StorageService.remove(STORAGE_KEYS.AUTH_TOKEN);
      }
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  }

  static async getCurrentUser(): Promise<User | null> {
    try {
      // Check local storage first (with timeout)
      const storagePromise = StorageService.get<User>(STORAGE_KEYS.USER);
      const timeoutPromise = new Promise<null>((resolve) => 
        setTimeout(() => resolve(null), 2000)
      );
      
      const localUser = await Promise.race([storagePromise, timeoutPromise]);
      
      if (localUser?.isGuest) {
        return localUser;
      }

      // Check Firebase auth state - skip if not configured
      if (!auth || !isFirebaseConfigured()) {
        return localUser || null;
      }

      // Quick check - don't wait long for Firebase
      try {
        const firebaseUser = auth.currentUser;
        
        if (!firebaseUser) {
          return localUser || null;
        }

        // Get user data from Firestore with timeout
        if (!db) return localUser || null;
        
        const userDocPromise = getDoc(doc(db, 'users', firebaseUser.uid));
        const firestoreTimeout = new Promise<null>((resolve) => 
          setTimeout(() => resolve(null), 3000)
        );
        
        const userDoc = await Promise.race([userDocPromise, firestoreTimeout]);
        
        if (!userDoc || !userDoc.exists()) {
          return localUser || null;
        }

        const userData = userDoc.data() as User;
        // Don't await storage set - do it in background
        StorageService.set(STORAGE_KEYS.USER, userData).catch(() => {});

        return userData;
      } catch (firebaseError) {
        // Firebase error - return local user if available
        console.error('Firebase check error:', firebaseError);
        return localUser || null;
      }
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  }

  static async updateUserPreferences(preferences: Partial<UserPreferences>): Promise<void> {
    try {
      const user = await this.getCurrentUser();
      
      if (!user || user.isGuest) {
        // Update local storage for guests
        const updatedUser = {
          ...user!,
          preferences: { ...user!.preferences, ...preferences },
        };
        await StorageService.set(STORAGE_KEYS.USER, updatedUser);
        return;
      }

      // Update Firestore for authenticated users
      if (db) {
        await updateDoc(doc(db, 'users', user.id), {
          preferences: { ...user.preferences, ...preferences },
        });
      }

      // Update local storage
      const updatedUser = {
        ...user,
        preferences: { ...user.preferences, ...preferences },
      };
      await StorageService.set(STORAGE_KEYS.USER, updatedUser);
    } catch (error) {
      console.error('Update preferences error:', error);
      throw error;
    }
  }

  static async resetPassword(email: string): Promise<void> {
    try {
      if (!auth || !isFirebaseConfigured()) {
        throw new Error('Firebase not configured');
      }
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      console.error('Reset password error:', error);
      throw error;
    }
  }
}
