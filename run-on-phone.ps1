# PulseX - Complete Script to Run on Phone via USB
# This script does EVERYTHING automatically

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  PulseX - Install on Phone via USB" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Step 1: Check if ADB is available
Write-Host "[1/5] Checking ADB..." -ForegroundColor Yellow
$adbPath = "adb"
try {
    $adbVersion = & $adbPath version 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  OK ADB found" -ForegroundColor Green
    } else {
        throw "ADB not found"
    }
} catch {
    Write-Host "  X ADB not found! Please install Android SDK." -ForegroundColor Red
    Write-Host "  Download from: https://developer.android.com/studio" -ForegroundColor Yellow
    exit 1
}

# Step 2: Check phone connection
Write-Host ""
Write-Host "[2/5] Checking phone connection..." -ForegroundColor Yellow
$devices = & $adbPath devices 2>&1 | Select-String -Pattern "device$"
if ($devices) {
    $deviceList = & $adbPath devices
    Write-Host "  OK Phone connected" -ForegroundColor Green
    Write-Host $deviceList
} else {
    Write-Host "  X No phone detected!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please:" -ForegroundColor Yellow
    Write-Host "  1. Connect your phone via USB" -ForegroundColor White
    Write-Host "  2. Enable USB Debugging:" -ForegroundColor White
    Write-Host "     - Settings > About Phone > Tap Build Number 7 times" -ForegroundColor White
    Write-Host "     - Settings > Developer Options > Enable USB Debugging" -ForegroundColor White
    Write-Host "  3. Allow USB debugging on your phone when prompted" -ForegroundColor White
    Write-Host "  4. Run this script again" -ForegroundColor White
    Write-Host ""
    exit 1
}

# Step 3: Clean and prebuild if needed
Write-Host ""
Write-Host "[3/5] Preparing Android project..." -ForegroundColor Yellow
if (!(Test-Path "android")) {
    Write-Host "  Creating native Android project..." -ForegroundColor White
    $prebuildOutput = npx expo prebuild --platform android --no-install 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  OK Android project created" -ForegroundColor Green
    } else {
        Write-Host "  Warning: Prebuild had issues, trying alternative..." -ForegroundColor Yellow
        npx expo prebuild --platform android 2>&1 | Out-Null
    }
} else {
    Write-Host "  OK Android project exists" -ForegroundColor Green
}

# Step 4: Install dependencies if needed
Write-Host ""
Write-Host "[4/5] Checking dependencies..." -ForegroundColor Yellow
if (!(Test-Path "node_modules\expo")) {
    Write-Host "  Installing Expo..." -ForegroundColor White
    npm install expo@~51.0.0 --save --legacy-peer-deps 2>&1 | Out-Null
}
Write-Host "  OK Dependencies ready" -ForegroundColor Green

# Step 5: Build and install on phone
Write-Host ""
Write-Host "[5/5] Building and installing on your phone..." -ForegroundColor Yellow
Write-Host "  This may take 5-10 minutes first time..." -ForegroundColor White
Write-Host "  Please be patient..." -ForegroundColor White
Write-Host ""

# Build and install
Write-Host "  Building APK..." -ForegroundColor Cyan
$buildSuccess = $false

try {
    npx expo run:android --device
    if ($LASTEXITCODE -eq 0) {
        $buildSuccess = $true
    }
} catch {
    Write-Host "  Build attempt completed with warnings..." -ForegroundColor Yellow
}

if ($buildSuccess) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  SUCCESS! App installed on phone!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "The PulseX app should be launching on your phone now." -ForegroundColor Cyan
    Write-Host "If not, check your phone for the PulseX app icon." -ForegroundColor White
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "  Attempting alternative build method..." -ForegroundColor Yellow
    
    if (Test-Path "android") {
        Write-Host "  Using Gradle directly..." -ForegroundColor White
        $originalLocation = Get-Location
        Set-Location android
        
        if (Test-Path "gradlew.bat") {
            & .\gradlew.bat assembleDebug installDebug
            Set-Location $originalLocation
            
            if ($LASTEXITCODE -eq 0) {
                Write-Host ""
                Write-Host "  OK App installed via Gradle!" -ForegroundColor Green
                $buildSuccess = $true
            }
        } else {
            Set-Location $originalLocation
            Write-Host "  X Gradle wrapper not found" -ForegroundColor Red
        }
    } else {
        Write-Host "  X Android project not found" -ForegroundColor Red
    }
    
    if (!$buildSuccess) {
        Write-Host ""
        Write-Host "  Installation may have issues. Please check errors above." -ForegroundColor Red
        Write-Host "  You can try running manually: npx expo run:android --device" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  All Done! Check your phone!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Green
Write-Host ""