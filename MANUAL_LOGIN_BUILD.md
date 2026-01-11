# 🔐 Manual Login & Build Instructions

## Your Expo Credentials:
- **Username**: prem007
- **Email**: uchihaprem007k@gmail.com
- **Password**: bankaixd0

## Steps to Build & Install on Phone:

### Option 1: Manual Login (Recommended)

1. **Open Terminal/PowerShell in the project folder**

2. **Login to Expo:**
   ```bash
   npx expo login
   ```
   When prompted:
   - Choose: `username` (not email)
   - Enter: `prem007`
   - Password: `bankaixd0`

3. **Verify login:**
   ```bash
   npx expo whoami
   ```
   Should show: `Logged in as prem007`

4. **Build and install on your phone:**
   ```bash
   npx expo run:android --device
   ```
   Or if you need to specify device:
   ```bash
   $deviceId = (adb devices | Select-String "device$").ToString().Split("`t")[0]
   $env:ANDROID_SERIAL = $deviceId
   npx expo run:android --device
   ```

### Option 2: Use EAS Build (Cloud Build - More Reliable)

1. **Login to EAS:**
   ```bash
   npm install -g eas-cli
   eas login
   ```
   Use: prem007 / bankaixd0

2. **Build development client:**
   ```bash
   eas build --platform android --profile development --local
   ```

3. **Or build APK directly:**
   ```bash
   eas build --platform android --profile preview --local
   ```

4. **Install APK:**
   ```bash
   adb install build-*.apk
   ```

### Option 3: Use Expo Go (NO BUILD, NO LOGIN NEEDED!)

**This is the EASIEST method:**

1. **Install Expo Go** on your phone from Play Store/App Store

2. **Start Expo server:**
   ```bash
   npx expo start --tunnel
   ```

3. **Scan QR code** with Expo Go app

4. **App loads instantly!** No build, no login needed!

---

## Current Status:

Your device **I2403** (10BF3T30UB007KS) is connected.

**Quickest way right now:**
```bash
npx expo start --tunnel
```
Then scan QR code with Expo Go app. Works immediately!



