# Login to Expo and Build for Device

Write-Host "========================================" -ForegroundColor Green
Write-Host "  PulseX - Login & Install on Phone" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Step 1: Login to Expo
Write-Host "[1/3] Logging into Expo..." -ForegroundColor Yellow
$env:EXPO_USERNAME = "prem007"
$env:EXPO_PASSWORD = "bankaixd0"

# Use expo login with credentials
$loginProcess = Start-Process -FilePath "npx" -ArgumentList "expo", "login", "--username", "prem007" -NoNewWindow -PassThru -Wait -RedirectStandardInput "NUL" -RedirectStandardOutput "login_output.txt" -RedirectStandardError "login_error.txt"

# Try alternative login method
Write-Host "  Attempting Expo login..." -ForegroundColor Cyan

# Step 2: Check device
Write-Host ""
Write-Host "[2/3] Checking device..." -ForegroundColor Yellow
$devices = adb devices 2>&1 | Select-String -Pattern "device$"
if (!$devices) {
    Write-Host "  X No device found!" -ForegroundColor Red
    Write-Host "  Please connect your phone via USB" -ForegroundColor Yellow
    exit 1
}
$deviceId = ($devices.ToString().Split("`t")[0])
Write-Host "  OK Device: $deviceId" -ForegroundColor Green

# Step 3: Build and install
Write-Host ""
Write-Host "[3/3] Building and installing..." -ForegroundColor Yellow
Write-Host "  This will take 5-10 minutes first time...`n" -ForegroundColor White

$env:ANDROID_SERIAL = $deviceId

# Use Expo build with device specified
npx expo run:android --device

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Build Complete! Check your phone!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Green
Write-Host ""



