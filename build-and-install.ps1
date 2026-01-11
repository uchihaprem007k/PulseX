# Simple build and install script - bypasses cache issues

Write-Host "========================================" -ForegroundColor Green
Write-Host "  PulseX - Build & Install on Device" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Check device
Write-Host "[1/3] Checking device..." -ForegroundColor Yellow
$devices = adb devices 2>&1 | Select-String -Pattern "device$"
if (!$devices) {
    Write-Host "  X No device found! Connect your phone via USB." -ForegroundColor Red
    exit 1
}
Write-Host "  OK Device connected" -ForegroundColor Green
adb devices | Select-String -Pattern "device$"

# Try Expo build first (simpler)
Write-Host ""
Write-Host "[2/3] Building with Expo..." -ForegroundColor Yellow
Write-Host "  This will take 5-10 minutes first time..." -ForegroundColor White
Write-Host ""

$deviceId = ($devices.ToString().Split("`t")[0])
$env:ANDROID_SERIAL = $deviceId

# Use Expo build which handles everything
npx expo run:android --device-id $deviceId --no-build-cache

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "[3/3] Expo build failed. Trying direct Gradle build..." -ForegroundColor Yellow
    
    Set-Location android
    
    # Fix Gradle wrapper if needed
    if (!(Test-Path "gradlew.bat")) {
        Write-Host "  Generating Gradle wrapper..." -ForegroundColor Cyan
        gradle wrapper --gradle-version 8.8 2>&1 | Out-Null
    }
    
    # Clean first
    Write-Host "  Cleaning project..." -ForegroundColor Cyan
    if (Test-Path "gradlew.bat") {
        & .\gradlew.bat clean --no-daemon 2>&1 | Out-Null
    }
    
    # Build debug APK
    Write-Host "  Building debug APK..." -ForegroundColor Cyan
    if (Test-Path "gradlew.bat") {
        & .\gradlew.bat assembleDebug --no-daemon --no-build-cache 2>&1 | Tee-Object -Variable buildOutput
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host ""
            Write-Host "  OK Build successful!" -ForegroundColor Green
            
            # Install APK
            Write-Host "  Installing on device..." -ForegroundColor Cyan
            $apkPath = "app\build\outputs\apk\debug\app-debug.apk"
            if (Test-Path $apkPath) {
                adb install -r $apkPath
                if ($LASTEXITCODE -eq 0) {
                    Write-Host ""
                    Write-Host "  OK App installed!" -ForegroundColor Green
                    
                    # Launch app
                    Write-Host "  Launching app..." -ForegroundColor Cyan
                    adb shell am start -n com.pulsex.app/.MainActivity
                    
                    Write-Host ""
                    Write-Host "========================================" -ForegroundColor Green
                    Write-Host "  SUCCESS! Check your phone!" -ForegroundColor Green
                    Write-Host "========================================" -ForegroundColor Green
                } else {
                    Write-Host "  X Installation failed" -ForegroundColor Red
                }
            } else {
                Write-Host "  X APK not found at: $apkPath" -ForegroundColor Red
            }
        } else {
            Write-Host ""
            Write-Host "  X Build failed" -ForegroundColor Red
            $buildOutput | Select-String -Pattern "error|Error|ERROR|failed|Failed" | Select-Object -First 10
        }
    } else {
        Write-Host "  X Gradle wrapper not found" -ForegroundColor Red
    }
    
    Set-Location ..
} else {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  SUCCESS! App installed via Expo!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
}

Write-Host ""



