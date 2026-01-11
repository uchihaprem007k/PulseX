# Final Build Script - Multiple fallback methods

Write-Host "========================================" -ForegroundColor Green
Write-Host "  PulseX - Final Build Attempt" -ForegroundColor Cyan  
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Check device
$deviceInfo = adb devices 2>&1 | Select-String -Pattern "device$"
if (!$deviceInfo) {
    Write-Host "ERROR: No device connected!" -ForegroundColor Red
    Write-Host "Please connect your phone via USB and enable USB debugging." -ForegroundColor Yellow
    exit 1
}

$deviceId = ($deviceInfo.ToString().Split("`t")[0])
Write-Host "Device: $deviceId" -ForegroundColor Green
Write-Host ""

# Method 1: Try Expo build (handles everything)
Write-Host "[Method 1] Trying Expo build..." -ForegroundColor Cyan
$env:ANDROID_SERIAL = $deviceId

npx expo run:android --device-id $deviceId --port 8082 2>&1 | Tee-Object -Variable expoOutput

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  SUCCESS! App installed via Expo!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    exit 0
}

Write-Host ""
Write-Host "[Method 2] Expo failed. Trying direct Gradle build..." -ForegroundColor Yellow
Write-Host ""

# Method 2: Direct Gradle build
Set-Location android

# Make sure gradlew exists
if (!(Test-Path "gradlew.bat")) {
    Write-Host "Gradle wrapper missing. Trying to fix..." -ForegroundColor Yellow
    # Download gradle wrapper
    $gradleVersion = "8.8"
    $wrapperUrl = "https://raw.githubusercontent.com/gradle/gradle/v$gradleVersion/gradle/wrapper/gradle-wrapper.jar"
    # We'll need gradlew files from a template
}

if (Test-Path "gradlew.bat") {
    Write-Host "Building APK..." -ForegroundColor Cyan
    & .\gradlew.bat clean assembleDebug --no-daemon 2>&1 | Tee-Object -Variable gradleOutput
    
    if ($LASTEXITCODE -eq 0 -or $gradleOutput -match "BUILD SUCCESSFUL") {
        Write-Host ""
        Write-Host "  ✓ Build successful!" -ForegroundColor Green
        
        $apkPath = "app\build\outputs\apk\debug\app-debug.apk"
        if (Test-Path $apkPath) {
            Write-Host "  Installing on device..." -ForegroundColor Cyan
            adb install -r $apkPath
            
            if ($LASTEXITCODE -eq 0) {
                Write-Host "  Launching app..." -ForegroundColor Cyan
                adb shell am start -n com.pulsex.app/.MainActivity
                
                Write-Host ""
                Write-Host "========================================" -ForegroundColor Green
                Write-Host "  SUCCESS! App is now on your phone!" -ForegroundColor Green
                Write-Host "========================================" -ForegroundColor Green
            } else {
                Write-Host "  Installation failed. Try manually: adb install -r $apkPath" -ForegroundColor Yellow
            }
        }
    } else {
        Write-Host ""
        Write-Host "  Build failed. Checking errors..." -ForegroundColor Red
        $gradleOutput | Select-String -Pattern "error|Error|ERROR" | Select-Object -First 10
    }
} else {
    Write-Host "  Gradle wrapper not available" -ForegroundColor Red
}

Set-Location ..

Write-Host ""
Write-Host "If build failed, try:" -ForegroundColor Yellow
Write-Host "  1. Free up disk space (need at least 5GB free)" -ForegroundColor White
Write-Host "  2. Close Android Studio if open" -ForegroundColor White
Write-Host "  3. Restart computer and try again" -ForegroundColor White
Write-Host "  4. Use Expo Go app instead (easier method)" -ForegroundColor White
Write-Host ""



