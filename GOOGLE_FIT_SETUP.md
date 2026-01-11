# Google Fit Integration Setup Guide

This guide will help you set up Google Fit integration for PulseX on Android.

## Prerequisites

- Google Cloud Console account
- Firebase project with Android app configured
- Android development environment set up

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Note your Project ID for later use

## Step 2: Enable Google Fitness API

1. In Google Cloud Console, navigate to **APIs & Services** > **Library**
2. Search for "Google Fitness API"
3. Click on it and press **Enable**
4. Also enable "Google Sign-In API" if not already enabled

## Step 3: Create OAuth 2.0 Client ID

### For Android App

1. Go to **APIs & Services** > **Credentials**
2. Click **Create Credentials** > **OAuth client ID**
3. If prompted, configure OAuth consent screen:
   - User Type: External (for development) or Internal (for organization)
   - Fill in required fields (App name, Support email, etc.)
   - Add scopes:
     - `.../auth/fitness.activity.read`
     - `.../auth/fitness.activity.write`
     - `.../auth/fitness.body.read`
     - `.../auth/fitness.body.write`
     - `.../auth/fitness.location.read`
     - `.../auth/fitness.location.write`
     - `.../auth/fitness.heart_rate.read`
     - `.../auth/fitness.sleep.read`
4. Click **Save and Continue** through the remaining steps
5. Back in Credentials, click **Create Credentials** > **OAuth client ID**
6. Application type: **Android**
7. Enter:
   - **Name**: PulseX Android
   - **Package name**: `com.pulsex.app`
   - **SHA-1 certificate fingerprint**: (see below how to get this)

### Getting SHA-1 Certificate Fingerprint

#### For Debug Build:

```bash
# On macOS/Linux
keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android | grep SHA1

# On Windows
keytool -list -v -keystore %USERPROFILE%\.android\debug.keystore -alias androiddebugkey -storepass android -keypass android
```

Copy the SHA-1 value (format: `XX:XX:XX:...`)

#### For Release Build:

```bash
keytool -list -v -keystore your-release-key.keystore -alias your-key-alias
```

8. Click **Create**
9. **Important**: Copy the **Client ID** (not the Client Secret) - you'll need this

### For Web Application (Required for Firebase)

1. Still in Credentials, click **Create Credentials** > **OAuth client ID**
2. Application type: **Web application**
3. Name: PulseX Web
4. Authorized redirect URIs: 
   - `https://your-project.firebaseapp.com/__/auth/handler`
   - `http://localhost:8080` (for local development)
5. Click **Create**
6. Copy the **Client ID** - this is your Web Client ID for Firebase

## Step 4: Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to **Project Settings** > **General** tab
4. Scroll down to **Your apps** section
5. Add Android app if not already added:
   - Package name: `com.pulsex.app`
   - App nickname: PulseX Android
   - Download `google-services.json`
   - Place it in `android/app/` directory
6. Go to **Authentication** > **Sign-in method**
7. Enable **Google** sign-in:
   - Web client ID: (paste your Web Client ID from Step 3)
   - Click **Save**

## Step 5: Install Required Packages

The app already includes `react-native-google-fit` in `package.json`. If you need to reinstall:

```bash
npm install react-native-google-fit
# or
yarn add react-native-google-fit
```

For bare React Native (if not using Expo managed workflow):

```bash
cd android && ./gradlew clean && cd ..
npx react-native run-android
```

## Step 6: Configure Android App

### Update `android/app/build.gradle`:

```gradle
dependencies {
    // ... existing dependencies
    
    // Google Fit and Auth
    implementation 'com.google.android.gms:play-services-fitness:21.0.1'
    implementation 'com.google.android.gms:play-services-auth:20.7.0'
    
    // Firebase
    implementation platform('com.google.firebase:firebase-bom:32.0.0')
    implementation 'com.google.firebase:firebase-auth'
    implementation 'com.google.firebase:firebase-firestore'
}
```

### Update `android/build.gradle`:

```gradle
buildscript {
    dependencies {
        // ... existing dependencies
        classpath 'com.google.gms:google-services:4.3.15'
    }
}
```

### Update `android/app/build.gradle` (at the bottom):

```gradle
apply plugin: 'com.google.gms.google-services'
```

## Step 7: Update Code with OAuth Client ID

In `src/services/googleFitService.ts`, when implementing actual Google Fit integration, you'll need:

1. The Android OAuth Client ID from Step 3
2. Update the authorization flow to use the actual Client ID

Example structure (when implementing):

```typescript
import GoogleFit, { Scopes } from 'react-native-google-fit';

const options = {
  scopes: [
    Scopes.FITNESS_ACTIVITY_READ,
    Scopes.FITNESS_ACTIVITY_WRITE,
    Scopes.FITNESS_BODY_READ,
    Scopes.FITNESS_BODY_WRITE,
    Scopes.FITNESS_LOCATION_READ,
    Scopes.FITNESS_LOCATION_WRITE,
    Scopes.FITNESS_HEART_RATE_READ,
    Scopes.FITNESS_SLEEP_READ,
  ],
};

// Authorize
const authorized = await GoogleFit.authorize(options);
```

## Step 8: Test the Integration

1. Build and run the app on an Android device or emulator
2. Make sure Google Play Services is installed and updated
3. Go to Dashboard screen
4. Tap "Connect Google Fit"
5. You should see Google's OAuth consent screen
6. Grant permissions
7. The app should now be able to read fitness data

## Step 9: Requesting Data

The app is structured to request data from Google Fit. Example implementation:

```typescript
// Get today's steps
const today = new Date();
const startOfDay = new Date(today.setHours(0, 0, 0, 0));
const endOfDay = new Date(today.setHours(23, 59, 59, 999));

const steps = await GoogleFit.getDailyStepCountSamples({
  startDate: startOfDay.toISOString(),
  endDate: endOfDay.toISOString(),
});

// Get calories
const calories = await GoogleFit.getDailyCalorieSamples({
  startDate: startOfDay.toISOString(),
  endDate: endOfDay.toISOString(),
});
```

## Troubleshooting

### "API key not valid" error
- Make sure you've enabled Google Fitness API in Cloud Console
- Check that your package name matches exactly
- Verify SHA-1 fingerprint is correct

### "App not authorized" error
- Check OAuth consent screen is configured
- Verify scopes are added correctly
- Make sure Client ID is correct

### "Permission denied" error
- Check that permissions are added to `AndroidManifest.xml`
- Verify runtime permissions are requested (handled in `googleFitService.ts`)
- Make sure Google Play Services is up to date

### Data not syncing
- Ensure background sync is enabled in device settings
- Check that Google Fit app has location permission
- Verify the device has Google Play Services

## Testing with Mock Data

Currently, the app uses mock data for development. To test with real Google Fit data:

1. Complete the OAuth setup above
2. Update `src/services/googleFitService.ts` to use actual API calls
3. Test on a physical device with Google Fit installed
4. Ensure test account has some fitness data recorded

## Production Considerations

1. **OAuth Consent Screen**: Must be verified for production use
2. **SHA-1 for Release**: Add your release keystore SHA-1 to OAuth credentials
3. **API Quotas**: Monitor API usage in Cloud Console
4. **Privacy Policy**: Required for OAuth consent screen approval
5. **Data Usage**: Clearly state how you use fitness data in your privacy policy

## Additional Resources

- [Google Fit API Documentation](https://developers.google.com/fit/rest/v1/get-started)
- [React Native Google Fit Package](https://github.com/StasDoskalenko/react-native-google-fit)
- [Firebase Google Authentication](https://firebase.google.com/docs/auth/android/google-signin)
- [Google OAuth 2.0 Guide](https://developers.google.com/identity/protocols/oauth2)

---

**Note**: The current implementation uses mock data. Replace mock implementations with actual Google Fit API calls using `react-native-google-fit` package for production use.


