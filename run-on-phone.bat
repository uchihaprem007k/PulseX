@echo off
REM PulseX - Complete Script to Run on Phone via USB
REM This script does EVERYTHING automatically

echo.
echo ========================================
echo   PulseX - Install on Phone via USB
echo ========================================
echo.

REM Check if PowerShell is available
where powershell >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo Running setup script...
    echo.
    powershell.exe -ExecutionPolicy Bypass -File "%~dp0run-on-phone.ps1"
) else (
    echo PowerShell not found! Using basic method...
    echo.
    goto basic_method
)

goto end

:basic_method
echo [Step 1] Checking phone connection...
adb devices
echo.
echo [Step 2] Building and installing...
echo This will take 5-10 minutes first time...
echo.
npx expo run:android --device
echo.
echo Done! Check your phone.
echo.

:end
pause
