# 🚀 How to Run PulseX on Your Phone - COMPLETE GUIDE

## ✅ All Setup Complete! 

The app is ready to run. Follow these steps:

## Step 1: Install Expo Go on Your Phone

### Android:
1. Open Google Play Store
2. Search for "Expo Go"
3. Install the app

### iOS:
1. Open App Store  
2. Search for "Expo Go"
3. Install the app

**Download Links:**
- Android: https://play.google.com/store/apps/details?id=host.exp.exponent
- iOS: https://apps.apple.com/app/expo-go/id982107779

## Step 2: Start the Development Server

The server should be starting now. In your terminal, you should see:

```
› Metro waiting on exp://192.168.x.x:8081
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)

› Press a │ open Android
› Press i │ open iOS simulator  
› Press w │ open web
› Press Shift+T │ toggle tunnel mode
```

## Step 3: Scan the QR Code

### On Android:
1. Open **Expo Go** app
2. Tap **"Scan QR Code"**
3. Point camera at the QR code in terminal
4. Or use Camera app → it will prompt to open Expo Go

### On iOS:
1. Open **Camera** app
2. Point at the QR code in terminal
3. Tap the notification to open in Expo Go

## Step 4: Wait for App to Load

- First load may take 30-60 seconds
- You'll see "Downloading JavaScript bundle..."
- Then the app will open!

## Step 5: Use Guest Mode (Recommended for First Time)

When the app opens:
1. You'll see the **PulseX** login screen
2. Tap **"Continue as Guest"** (no Firebase setup needed!)
3. You'll see the beautiful dashboard with mock data
4. Explore all features!

## 🔧 Troubleshooting

### If you don't see QR code:
```bash
npx expo start --clear
```

### If connection fails:
1. **Check Wi-Fi**: Make sure phone and computer are on same network
2. **Try Tunnel Mode**: In Expo terminal, press `Shift + T`
3. **Check Firewall**: Allow Node.js through Windows Firewall

### If app crashes on launch:
1. Check terminal for errors
2. Try: `npm start -- --reset-cache`
3. Restart Expo: Press `r` in terminal

### If you see module errors:
```bash
npm install
npx expo start --clear
```

## 📱 What You Can Do Now

Once the app loads, you can:
- ✅ View Dashboard with animated rings
- ✅ See mock fitness data (steps, calories, distance)
- ✅ Browse Workouts (filter by category/difficulty)
- ✅ View Profile & Settings
- ✅ Use Guest Mode (all features work!)

## 🎯 Features Available

### ✅ Working Right Now:
- Dashboard with progress rings
- Workout list and filtering
- Profile screen
- Settings management
- Guest mode (no login required)
- Mock data for testing

### ⚙️ Needs Configuration (Later):
- Firebase Authentication (for email/Google login)
- Google Fit (for real fitness data on Android)
- Actual API integrations

## 🎨 App Features

The app includes:
- Premium dark UI design
- Smooth animations
- Glassmorphism effects
- Haptic feedback
- Parallax scrolling
- Animated progress rings
- Workout plans
- Profile management

## 📞 Next Steps After Running

1. **Test Guest Mode** - Everything works without setup!
2. **Explore UI** - Check out all screens
3. **Configure Firebase** (optional) - See README.md for instructions
4. **Setup Google Fit** (optional) - See GOOGLE_FIT_SETUP.md

---

**The app should be starting now! Look for the QR code in your terminal. 🎉**


