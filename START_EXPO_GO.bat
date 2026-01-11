@echo off
echo ========================================
echo   PulseX - Start Expo Go Server
echo ========================================
echo.
echo This is the SIMPLEST method!
echo NO BUILD NEEDED - App runs instantly!
echo.
echo Steps:
echo 1. Make sure Expo Go app is installed on your phone
echo 2. Wait for QR code to appear below
echo 3. Scan QR code with Expo Go app
echo 4. App loads instantly!
echo.
echo Press any key to start Expo server...
pause

echo.
echo Starting Expo server with tunnel mode...
echo (This works from anywhere, not just same Wi-Fi)
echo.

npx expo start --tunnel

pause


