@echo off
title PulseX - Running on Device
color 0A
echo.
echo ========================================
echo   PulseX - Starting for Your Device
echo ========================================
echo.
echo Device: 10BF3T30UB007KS (Connected)
echo.
echo QR CODE WILL APPEAR BELOW!
echo.
echo Steps:
echo 1. Wait for QR code to appear below
echo 2. Open Expo Go app on your phone
echo 3. Tap "Scan QR Code"
echo 4. Point camera at QR code
echo 5. App loads on your phone!
echo.
echo ========================================
echo.
echo Starting Expo server with cleared cache...
echo (This ensures NativeWind v4 config is applied)
echo.

npx expo start --tunnel --clear

pause


