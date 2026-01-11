@echo off
title PulseX - Expo Server
color 0A
echo.
echo ========================================
echo   PulseX - Starting Expo Server
echo ========================================
echo.
echo QR CODE WILL APPEAR BELOW!
echo.
echo Steps:
echo 1. Install Expo Go app on your phone (if not installed)
echo 2. Wait for QR code to appear below
echo 3. Open Expo Go app on phone
echo 4. Tap "Scan QR Code"
echo 5. Point camera at QR code in this window
echo 6. App loads on your phone!
echo.
echo ========================================
echo.
echo Starting server...
echo.

npx expo start --tunnel --clear

pause
