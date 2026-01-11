@echo off
echo ========================================
echo PulseX - Starting WITHOUT Expo Login
echo ========================================
echo.
echo This will start the app locally.
echo NO Expo account needed!
echo.
echo Wait for QR code, then scan with Expo Go app.
echo.
pause
npx expo start --offline --no-dev --minify
pause


