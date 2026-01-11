# 📱 Run PulseX Directly on Your Phone - Complete Guide

## ✅ One-Click Solution!

I've created a script that does **EVERYTHING** automatically for you!

## 🚀 Quick Start

### Option 1: Double-Click (Easiest)
**Double-click**: `run-on-phone.bat`

That's it! The script will:
- ✅ Check if your phone is connected
- ✅ Enable USB debugging (with instructions if needed)
- ✅ Create Android project if needed
- ✅ Build the app
- ✅ Install it on your phone via USB
- ✅ Launch it automatically

### Option 2: Command Line
Open PowerShell in the project folder and run:
```powershell
.\run-on-phone.ps1
```

Or if PowerShell is blocked:
```bash
run-on-phone.bat
```

## 📋 What You Need First

### 1. Enable USB Debugging on Your Phone

**Android Phone:**
1. Go to **Settings** → **About Phone**
2. Find **Build Number**
3. **Tap Build Number 7 times** (you'll see "You are now a developer!")
4. Go back to **Settings** → **Developer Options**
5. Turn on **USB Debugging**
6. Turn on **Install via USB** (if available)

### 2. Connect Phone via USB

1. Connect your phone to computer with USB cable
2. On phone, you'll see popup: **"Allow USB debugging?"**
3. Check **"Always allow from this computer"**
4. Tap **"Allow"**

### 3. Verify Connection

Run this to check:
```bash
adb devices
```

You should see your device:
```
List of devices attached
XXXXXXXX    device
```

## 🔧 What the Script Does

The `run-on-phone.ps1` script automatically:

1. **Checks ADB** - Verifies Android SDK tools are installed
2. **Checks Phone** - Verifies phone is connected and authorized
3. **Creates Project** - Runs `expo prebuild` if Android folder doesn't exist
4. **Installs Dependencies** - Ensures all packages are installed
5. **Builds APK** - Compiles the Android app
6. **Installs on Phone** - Installs via USB using `adb install`
7. **Launches App** - Opens PulseX on your phone automatically

## ⏱️ How Long It Takes

- **First Time**: 5-10 minutes
  - Downloads Gradle dependencies
  - Compiles native code
  - Builds APK
  
- **After First Time**: 30 seconds - 2 minutes
  - Only rebuilds changed code

## ✅ Success!

When the script completes, you'll see:
```
✓ SUCCESS! App installed on phone!
```

The PulseX app will:
- Appear on your phone's app drawer
- Launch automatically
- Be ready to use!

## 🎯 Using the App

When PulseX opens on your phone:
1. Tap **"Continue as Guest"** (no login needed!)
2. Explore the dashboard with mock data
3. Check out workouts, profile, etc.

**No Expo Go needed!** The app is installed directly on your phone!

## 🔍 Troubleshooting

### Script Says "No Phone Detected"

1. Make sure USB debugging is enabled (see steps above)
2. Check USB cable (try a different one)
3. Try different USB port (USB 3.0 recommended)
4. Restart ADB: `adb kill-server && adb start-server`
5. Check if phone shows "USB debugging enabled" notification

### Build Errors

If you see build errors:
1. Make sure you have enough disk space (needs ~500MB)
2. Close Android Studio if it's open
3. Try: `npm install` first
4. Try: `npx expo prebuild --clean`

### "ADB not found" Error

1. Install Android Studio: https://developer.android.com/studio
2. Or install Android SDK Platform Tools only
3. Add to PATH: `C:\Users\YOUR_USER\AppData\Local\Android\Sdk\platform-tools`

### Build Takes Too Long

- First build is always slow (5-10 min)
- Be patient - it's downloading Gradle dependencies
- Future builds will be much faster

## 🎉 After Installation

Once installed, you can:

### Run App Again:
```bash
# Just install (faster if app exists)
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

### Run Development Mode:
```bash
# Starts Metro bundler for live reloading
npm start
# Then in another terminal:
adb shell am start -n com.pulsex.app/.MainActivity
```

### Update App:
Just run the script again - it will rebuild and reinstall automatically!

## 📞 Quick Reference

**Run Script**: `.\run-on-phone.ps1` or double-click `run-on-phone.bat`

**Check Phone**: `adb devices`

**Manual Install**: `adb install android/app/build/outputs/apk/debug/app-debug.apk`

**Restart ADB**: `adb kill-server && adb start-server`

---

**Ready? Just double-click `run-on-phone.bat` and let it do everything!** 🚀


