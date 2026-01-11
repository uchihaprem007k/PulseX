# Build PulseX using Expo account credentials
param(
    [string]$username = "prem007",
    [string]$email = "uchihaprem007k@gmail.com"
)

Write-Host "========================================" -ForegroundColor Green
Write-Host "  PulseX - Build with Expo Account" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Check device
Write-Host "[1/4] Checking device..." -ForegroundColor Yellow
$devices = adb devices 2>&1 | Select-String -Pattern "device$"
if (!$devices) {
    Write-Host "  X No device found!" -ForegroundColor Red
    Write-Host "  Connect your phone via USB and enable USB debugging" -ForegroundColor Yellow
    exit 1
}
$deviceId = ($devices.ToString().Split("`t")[0])
Write-Host "  OK Device: $deviceId" -ForegroundColor Green

# Login to Expo (interactive)
Write-Host ""
Write-Host "[2/4] Logging into Expo..." -ForegroundColor Yellow
Write-Host "  Username: $username" -ForegroundColor Cyan
Write-Host "  Email: $email" -ForegroundColor Cyan
Write-Host ""
Write-Host "  NOTE: You'll need to enter your password manually" -ForegroundColor Yellow
Write-Host "  Password: bankaixd0" -ForegroundColor Gray
Write-Host ""
Write-Host "  Starting login process..." -ForegroundColor White

# Use EAS CLI login with credentials
$loginResult = npx eas login --username $username 2>&1

# Alternative: Use Expo login directly
Write-Host "  Attempting Expo login..." -ForegroundColor Cyan

# Step 3: Build with Expo account
Write-Host ""
Write-Host "[3/4] Building for device..." -ForegroundColor Yellow
Write-Host "  This uses Expo's build system (more reliable)" -ForegroundColor White
Write-Host "  Device: $deviceId`n" -ForegroundColor Cyan

$env:ANDROID_SERIAL = $deviceId

# Build and install using Expo
npx expo run:android --device

Write-Host ""
Write-Host "[4/4] Installation complete!" -ForegroundColor Green
Write-Host ""



