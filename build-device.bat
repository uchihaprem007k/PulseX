@echo off
echo ========================================
echo   PulseX - Build for Device I2403
echo ========================================
echo.
echo Stopping processes on port 8081...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":8081" ^| find "LISTENING"') do taskkill /F /PID %%a 2>nul
echo.
echo Building and installing on device...
echo This will take 5-10 minutes first time...
echo.
npx expo run:android --device --port 8082
pause


