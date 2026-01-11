# 📱 USB Debugging Setup - Run Directly on Phone

## ✅ Your Android SDK is Ready!

**Android SDK Found**: `C:\Users\ASUS\AppData\Local\Android\Sdk`  
**ADB Version**: 1.0.41

## Step 1: Enable USB Debugging on Your Phone

### Android Phone Setup:

1. **Enable Developer Options:**
   - Go to **Settings** → **About Phone**
   - Find **Build Number**
   - Tap **Build Number 7 times** (you'll see "You are now a developer!")

2. **Enable USB Debugging:**
   - Go back to **Settings** → **Developer Options** (or **System** → **Developer Options**)
   - Turn on **USB Debugging**
   - Turn on **Install via USB** (if available)
   - Turn on **USB Debugging (Security settings)** (if available)

3. **Connect Phone via USB:**
   - Connect phone to computer with USB cable
   - On phone, you may see "Allow USB debugging?" popup
   - Check **"Always allow from this computer"**
   - Tap **"Allow"** or **"OK"**

## Step 2: Verify Connection

Run this command to check if phone is detected:
```bash
adb devices
```

You should see your device listed:
```
List of devices attached
XXXXXXXX    device
```

If you see "unauthorized", tap "Allow" on your phone when the popup appears.

## Step 3: Build and Install App

### Option A: Development Build (Recommended)
This builds and installs directly via USB:
```bash
npm run run:android
```
or
```bash
npx expo run:android
```

This will:
1. Build the Android app
2. Install it directly on your phone via USB
3. Launch it automatically
4. Keep it connected for live reloading

### Option B: Build APK and Install Manually
```bash
npm run build:android
```

Then install manually:
```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

## Step 4: First Build

**First time building may take 5-10 minutes** because it needs to:
- Download Gradle dependencies
- Compile native code
- Build the APK

Subsequent builds will be much faster (30 seconds - 2 minutes).

## 🚀 Quick Start Command

Once USB debugging is enabled and phone is connected:

```bash
npm run run:android
```

This will:
- ✅ Build the app
- ✅ Install it on your phone
- ✅ Launch it automatically
- ✅ No Expo Go needed!
- ✅ App runs directly on your phone

## 🔧 Troubleshooting

### Phone Not Detected?
```bash
# Restart ADB server
adb kill-server
adb start-server
adb devices
```

### Still Not Working?
1. Try different USB cable
2. Try different USB port (USB 3.0 port recommended)
3. Install phone drivers if needed
4. Check if phone shows "USB debugging enabled" notification

### Build Errors?
- Make sure Java JDK is installed (required for Android builds)
- Make sure Android Studio is installed or at least Android SDK
- Try: `npx expo prebuild` first, then `npx expo run:android`

## ✅ What Happens Next

After running `npm run run:android`:
1. App builds (5-10 min first time)
2. App installs on your phone automatically
3. App launches on your phone
4. You see PulseX app icon on your phone
5. Tap "Continue as Guest" when app opens
6. Use the app directly - no Expo Go needed!

---

**Next Step**: Enable USB debugging on your phone, then run `npm run run:android`


