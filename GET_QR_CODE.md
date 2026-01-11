# 📱 How to See the QR Code

## The QR Code is in Your Terminal Window!

The Expo server should be starting now. **Check your terminal/command prompt window** - you should see:

### What to Look For:

```
┌─────────────────────────────────────┐
│  ████████████████████████████████  │
│  ████████████████████████████████  │
│  ████ ▄▄▄▄▄ █▀█ █▄█▀▀ ████████████  │
│  ████ █   █ █▀▀▀█ ▄▀▀█ ████████████ │
│  ████ █▄▄▄█ █▀ █▀▀▄▄█ ████████████ │
│  ████████████████████████████████  │
└─────────────────────────────────────┘

› Metro waiting on exp://192.168.x.x:8081
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)

› Press a │ open Android
› Press i │ open iOS simulator
› Press w │ open web
```

## 🔍 Can't See the QR Code?

### Option 1: Check Terminal Output
1. Look at the terminal window where you ran `npm start` or `npx expo start`
2. Scroll up if needed - the QR code appears when Metro bundler starts
3. Wait 10-20 seconds for it to fully load

### Option 2: Restart Expo Manually
Open a new terminal in the project folder and run:

```bash
npx expo start --clear
```

### Option 3: Use the Batch File
Double-click `show-qr.bat` in the project folder

### Option 4: Get Connection URL
If QR code doesn't show, look for a line like:
```
exp://192.168.1.100:8081
```

You can manually enter this in Expo Go app:
1. Open Expo Go
2. Tap "Enter URL manually"
3. Type: `exp://YOUR-IP:8081`

## 📲 How to Scan

### Android:
1. **Open Expo Go app** (install from Play Store if needed)
2. Tap **"Scan QR Code"** button
3. Point camera at the QR code in terminal
4. Or use **Camera app** - it will prompt to open Expo Go

### iOS:
1. Open **Camera app** (built-in iOS camera)
2. Point at the QR code in terminal  
3. Tap the notification that appears
4. It will open in Expo Go

## ⚡ Quick Start Commands

If you need to restart:

```bash
# Stop current server (Ctrl+C in terminal)
# Then start fresh:
npx expo start --clear
```

## 🔗 Direct Links to Expo Go

Install Expo Go if you don't have it:
- **Android**: https://play.google.com/store/apps/details?id=host.exp.exponent
- **iOS**: https://apps.apple.com/app/expo-go/id982107779

---

**The QR code should be visible in your terminal window right now!** 👆


