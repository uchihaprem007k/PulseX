@echo off
REM Fix Gradle Issues and Build APK

echo ========================================
echo   Fixing Gradle and Building APK
echo ========================================
echo.

echo [1/4] Stopping all Java processes...
taskkill /F /IM java.exe 2>nul
timeout /t 2 >nul

echo [2/4] Removing corrupted Gradle cache...
rmdir /s /q "%USERPROFILE%\.gradle\caches\8.8" 2>nul
echo   Gradle cache cleared

echo [3/4] Cleaning Android project...
cd android
if exist "gradlew.bat" (
    call gradlew.bat --stop 2>nul
    call gradlew.bat clean 2>nul
) else (
    echo   WARNING: gradlew.bat not found!
)
cd ..

echo [4/4] Rebuilding Android project...
echo   This will take 5-10 minutes...
echo.
call npx expo prebuild --platform android --clean

echo.
echo [5/4] Building APK...
cd android
if exist "gradlew.bat" (
    call gradlew.bat assembleDebug --no-daemon
    if %ERRORLEVEL% EQU 0 (
        echo.
        echo ========================================
        echo   BUILD SUCCESSFUL!
        echo ========================================
        echo.
        echo Installing on device...
        cd ..
        call adb install -r android\app\build\outputs\apk\debug\app-debug.apk
        call adb shell am start -n com.pulsex.app/.MainActivity
        echo.
        echo Done! Check your phone!
    ) else (
        echo.
        echo ========================================
        echo   BUILD FAILED
        echo ========================================
        echo.
        echo Try using Expo Go instead (no build needed):
        echo   npx expo start --tunnel
    )
) else (
    echo ERROR: gradlew.bat still missing after prebuild!
)
cd ..

pause


