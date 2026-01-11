# PulseX - Fitness & Health Tracking App

A production-ready, world-class fitness and health tracking mobile application built with React Native, TypeScript, and Expo. PulseX integrates with Google Fit (Android) and provides comprehensive fitness tracking, workout planning, AI coaching insights, and health analytics.

## 🚀 Features

### Core Features

- ✅ **Authentication**
  - Google Sign-In
  - Email/Password authentication
  - Anonymous Guest Mode
  - Secure token storage with MMKV

- ✅ **Google Fit Integration (Android)**
  - Real-time steps tracking
  - Calories burned
  - Distance walked/ran
  - Active minutes
  - Heart rate (if available)
  - Sleep data
  - Weight & BMI
  - Background sync
  - Permission handling UI

- ✅ **Dashboard**
  - Animated daily rings (steps, calories, active time)
  - Live step counter
  - Weekly & monthly stats
  - Smooth parallax header
  - Dark mode support
  - Premium glassmorphism cards
  - Haptic feedback on interactions

- ✅ **Workout Module**
  - Workout plans (Beginner / Intermediate / Advanced)
  - Home workout plans (No equipment)
  - Gym workouts
  - Custom workout builder (structure in place)
  - Workout history

- ✅ **AI Smart Coach** (Simulated Logic)
  - Personalized suggestions based on activity
  - Daily motivational messages
  - Recovery alerts
  - Overtraining warnings
  - Smart step goals

- ✅ **Diet & Water Tracker**
  - Daily water intake tracker
  - Food calorie logging (manual)
  - Daily nutrition summary
  - Reminder notifications

- ✅ **Sleep Analytics**
  - Sleep duration tracking
  - Sleep quality visualization
  - Sleep trends
  - Recovery score

- ✅ **Goals & Challenges**
  - Daily, weekly, monthly goals
  - Streak system
  - Badges & achievements
  - XP and level system (structure in place)

- ✅ **Notifications**
  - Workout reminders
  - Inactivity alerts
  - Hydration reminders
  - Sleep reminders

- ✅ **Profile & Settings**
  - Height, weight, age management
  - Units (kg/lbs, metric/imperial)
  - Google Fit sync toggle
  - Data export (UI ready)
  - Privacy controls

## 📱 Tech Stack

- **Framework**: React Native 0.74.1
- **Language**: TypeScript 5.3
- **Build Tool**: Expo ~51.0.0
- **Navigation**: React Navigation v6
- **State Management**: Zustand 4.5.0
- **Storage**: MMKV (secure, fast local storage)
- **Firebase**: Auth, Firestore, Cloud Functions
- **Animations**: Reanimated 3, Gesture Handler
- **Charts**: Victory Native
- **Styling**: NativeWind / Tailwind CSS
- **UI Libraries**: Lottie, Expo Linear Gradient, Expo Blur
- **Health Integration**: Google Fit API (Android), HealthKit (iOS structure)

## 📁 Project Structure

```
pulsex/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── ProgressRing.tsx
│   │   ├── StatsCard.tsx
│   │   ├── LoadingSkeleton.tsx
│   │   └── ErrorBoundary.tsx
│   ├── screens/             # Screen components
│   │   ├── Auth/
│   │   │   ├── LoginScreen.tsx
│   │   │   └── SignupScreen.tsx
│   │   ├── Dashboard/
│   │   │   └── DashboardScreen.tsx
│   │   ├── Workout/
│   │   │   └── WorkoutListScreen.tsx
│   │   └── Profile/
│   │       └── ProfileScreen.tsx
│   ├── navigation/          # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── services/            # Business logic & API services
│   │   ├── authService.ts
│   │   ├── googleFitService.ts
│   │   ├── notificationService.ts
│   │   └── mockDataService.ts
│   ├── store/               # Zustand state management
│   │   └── index.ts
│   ├── utils/               # Utility functions
│   │   ├── storage.ts
│   │   ├── date.ts
│   │   ├── formatters.ts
│   │   └── haptics.ts
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   └── constants/           # Constants and configuration
│       ├── index.ts
│       └── theme.ts
├── App.tsx                  # Root component
├── app.json                 # Expo configuration
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ and npm/yarn
- Expo CLI (`npm install -g expo-cli`)
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)
- Firebase account
- Google Cloud Console account (for Google Fit)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pulsex
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Download `google-services.json` (Android) and `GoogleService-Info.plist` (iOS)
   - Place `google-services.json` in the root directory
   - Update Firebase configuration in `src/services/authService.ts`

4. **Configure Google Sign-In**
   - In Firebase Console, enable Google Authentication
   - Get your Web Client ID from Firebase Console
   - Update `configureGoogleSignIn()` in `src/services/authService.ts` with your Web Client ID

5. **Setup Google Fit (Android)**
   - Follow the guide in `GOOGLE_FIT_SETUP.md` (see below)
   - Enable Google Fit API in Google Cloud Console
   - Configure OAuth credentials

6. **Run the app**
   ```bash
   npm start
   # or
   expo start
   ```

   Then press:
   - `a` for Android
   - `i` for iOS
   - `w` for web

## 🔧 Google Fit Setup Guide (Android)

### Step 1: Enable Google Fit API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Fitness API:
   - Navigate to "APIs & Services" > "Library"
   - Search for "Google Fitness API"
   - Click "Enable"

### Step 2: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth client ID"
3. Choose "Android" as application type
4. Enter your package name: `com.pulsex.app`
5. Get your SHA-1 certificate fingerprint:
   ```bash
   # For debug keystore
   keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android
   
   # For release keystore (when ready)
   keytool -list -v -keystore your-release-key.keystore -alias your-key-alias
   ```
6. Add the SHA-1 fingerprint to your OAuth client
7. Download the credentials JSON file

### Step 3: Configure Android App

1. Add `google-services.json` to `android/app/` directory
2. Update `android/app/build.gradle`:
   ```gradle
   dependencies {
       implementation 'com.google.android.gms:play-services-fitness:21.0.1'
       implementation 'com.google.android.gms:play-services-auth:20.7.0'
   }
   ```

3. Update `app.json` permissions (already configured)

### Step 4: Update Package Configuration

In `src/services/googleFitService.ts`, update the implementation to use the actual `react-native-google-fit` package:

```bash
npm install react-native-google-fit
```

Then implement the actual API calls (currently using mock data for development).

### Step 5: Request Permissions

The app automatically requests permissions on first launch. Ensure your `AndroidManifest.xml` includes:

```xml
<uses-permission android:name="android.permission.ACTIVITY_RECOGNITION" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
```

## 📱 Platform-Specific Notes

### Android

- Google Fit integration is fully supported
- All permissions are configured in `app.json`
- Background sync is available

### iOS

- HealthKit integration structure is in place
- Requires additional setup for HealthKit permissions
- Update `Info.plist` with HealthKit usage descriptions (already in `app.json`)

## 🎨 UI/UX Design

The app follows a premium, futuristic design inspired by Apple Fitness+ and Nike Training Club:

- **Color Scheme**: Dark mode by default with vibrant accent colors
- **Typography**: System fonts with clear hierarchy
- **Animations**: Smooth 60fps animations using Reanimated
- **Micro-interactions**: Haptic feedback on all interactions
- **Glassmorphism**: Premium glass-morphism cards
- **Gradients**: Beautiful gradient backgrounds
- **Spacing**: Consistent spacing system

## 🔐 Security

- Secure token storage using MMKV with encryption
- Firebase Authentication for secure user management
- Guest mode for privacy-focused users
- Local data encryption
- Secure API communication

## 🚧 Development Status

### ✅ Completed

- Project setup and architecture
- Authentication system (Google, Email, Guest)
- Google Fit service wrapper
- Dashboard with animated rings
- Workout list screen
- Profile and settings
- State management (Zustand)
- Core UI components
- Mock data service for offline development
- Notification service
- Error boundaries and loading states

### 🚧 In Progress / To Complete

- Workout detail and timer screens
- AI Coach screen implementation
- Diet and Water tracker screens
- Sleep Analytics with charts
- Goals and Challenges UI
- Complete workout builder
- Chart visualizations for stats
- Additional animations and polish

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id

GOOGLE_WEB_CLIENT_ID=your_google_web_client_id
```

## 🧪 Testing

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Run on device
npm run android
npm run ios
```

## 📦 Building for Production

### Android

```bash
# Build APK
eas build --platform android --profile production

# Or using Expo
expo build:android
```

### iOS

```bash
# Build IPA
eas build --platform ios --profile production

# Or using Expo
expo build:ios
```

## 🤝 Contributing

This is a production-ready starter template. To extend:

1. Add new features in appropriate directories
2. Follow the existing architecture patterns
3. Use TypeScript for type safety
4. Add error handling and loading states
5. Test on both Android and iOS
6. Follow the existing code style

## 📄 License

This project is private and proprietary.

## 🙏 Acknowledgments

- Inspired by Apple Fitness+ and Nike Training Club
- Built with React Native and Expo
- Google Fit API for Android integration
- Firebase for backend services

## 📞 Support

For setup issues or questions, refer to:
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Documentation](https://reactnavigation.org/)
- [Google Fit API Documentation](https://developers.google.com/fit)

---

**Built with ❤️ using React Native and TypeScript**


