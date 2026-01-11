# 📱 INSTALL PulseX on Your Phone - SIMPLEST METHOD

## ✅ The EASIEST Way (NO BUILD NEEDED!)

Since Gradle build has issues, use **Expo Go** - it's INSTANT!

### Step 1: Install Expo Go on Your Phone

- **Android**: https://play.google.com/store/apps/details?id=host.exp.exponent
- **iOS**: https://apps.apple.com/app/expo-go/id982107779

### Step 2: Start Expo Server

**Double-click**: `START_EXPO_GO.bat`

OR run in terminal:
```bash
npx expo start --tunnel
```

### Step 3: Scan QR Code

- **Android**: Open Expo Go → "Scan QR Code" → Point at terminal
- **iOS**: Open Camera → Point at terminal → Tap notification

### Step 4: Use the App!

- App loads instantly (30-60 seconds first time)
- Tap "Continue as Guest" when login screen appears
- Everything works! No Firebase setup needed!

---

## Why This Works Better:

✅ **NO Gradle build** - No build errors  
✅ **NO APK installation** - Runs directly  
✅ **NO USB required** - Works via QR code  
✅ **Works from anywhere** - Tunnel mode works on any network  
✅ **Live reloading** - Changes appear instantly  
✅ **No disk space issues** - Everything runs in memory  

---

## If You REALLY Want APK File:

1. **Fix Gradle Issues First:**
   - Free up more disk space (need 10GB+)
   - Install/Update Java JDK 17+
   - Check if Gradle wrapper is corrupted
   - Try: `cd android && gradle wrapper --gradle-version 8.8`

2. **Or Use EAS Build (Cloud Build):**
   ```bash
   npm install -g eas-cli
   eas login  # Use: prem007 / bankaixd0
   eas build --platform android --profile preview --local
   ```

3. **Or Build in Android Studio:**
   - Open `android` folder in Android Studio
   - Let it sync and fix issues
   - Build > Build Bundle(s) / APK(s) > Build APK(s)
   - Install: `adb install app-debug.apk`

---

## RECOMMENDED: Use Expo Go!

**Just double-click `START_EXPO_GO.bat` and scan the QR code!**

**That's it! App runs on your phone instantly!** 🎉


