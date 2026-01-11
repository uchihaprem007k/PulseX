# Quick Start Guide - Run PulseX on Your Phone

## 🚀 Running the App

### Option 1: Using Expo Go App (Easiest)

1. **Install Expo Go on your phone:**
   - **Android**: [Download from Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - **iOS**: [Download from App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **Start the development server:**
   ```bash
   npm start
   # or
   npx expo start
   ```

3. **Connect your phone:**
   - Scan the QR code shown in the terminal with:
     - **Android**: Expo Go app (Camera app will open Expo Go)
     - **iOS**: Camera app (will open Expo Go automatically)

4. **Make sure your phone and computer are on the same Wi-Fi network**

### Option 2: Using Tunnel (Works anywhere)

If you're not on the same Wi-Fi network:

```bash
npx expo start --tunnel
```

This uses Expo's tunnel service (may be slower but works from anywhere).

### Option 3: USB Connection (Android only)

```bash
# Enable USB debugging on your Android phone
# Then run:
npx expo start --android
```

## 📱 Troubleshooting

### If you see "Unable to connect" error:
1. Make sure both devices are on the same Wi-Fi
2. Check firewall settings (allow Node.js)
3. Try `npx expo start --tunnel`

### If you see module errors:
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npx expo start --clear
```

### If npm install failed due to disk space:
1. Free up disk space on your computer
2. Try installing again: `npm install`
3. Or use: `npm install --legacy-peer-deps` (may help with conflicts)

### If Expo CLI is not found:
```bash
npm install -g expo-cli
# or use npx (no global install needed)
npx expo start
```

## 🎯 Current Status

- ✅ App structure is ready
- ✅ Can run with Guest Mode (no Firebase needed initially)
- ✅ Mock data for development
- ⚠️ Firebase needs to be configured for email/Google login
- ⚠️ Google Fit needs setup for Android (see GOOGLE_FIT_SETUP.md)

## 🧪 Testing Guest Mode

The app works immediately in **Guest Mode**:
1. Launch the app
2. On login screen, tap **"Continue as Guest"**
3. You'll see the dashboard with mock data
4. All features work with mock data for testing

## 🔥 Next Steps

1. **For Firebase Authentication:**
   - Create Firebase project at https://console.firebase.google.com
   - Copy config to `src/services/authService.ts`
   - Update Firebase config object

2. **For Google Fit (Android):**
   - Follow `GOOGLE_FIT_SETUP.md`
   - Requires Google Cloud Console setup

3. **For production build:**
   ```bash
   npm install -g eas-cli
   eas build --platform android
   ```

## 📞 Need Help?

- Check terminal output for errors
- Check Expo logs in terminal
- Ensure Node.js 18+ is installed
- Ensure Expo CLI is available (or use npx)

---

**Once the server starts, scan the QR code with Expo Go app on your phone!**


