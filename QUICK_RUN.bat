@echo off
REM Quick run script - Uses Expo Go (NO BUILD NEEDED!)

echo ========================================
echo   PulseX - Quick Run (Expo Go Method)
echo ========================================
echo.
echo This method avoids Gradle build issues!
echo.
echo Steps:
echo 1. Make sure Expo Go app is installed on your phone
echo 2. Wait for QR code to appear below
echo 3. Scan QR code with Expo Go app
echo 4. App loads instantly!
echo.
echo.
pause

npx expo start --tunnel

pause


