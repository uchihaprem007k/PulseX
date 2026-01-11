# EAS Build Script with Credentials
# This uses Expo's build system which is more reliable than Gradle

Write-Host "========================================" -ForegroundColor Green
Write-Host "  PulseX - EAS Build (Cloud Build)" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Check device
Write-Host "[1/3] Checking device..." -ForegroundColor Yellow
$devices = adb devices 2>&1 | Select-String -Pattern "device$"
if (!$devices) {
    Write-Host "  X No device found!" -ForegroundColor Red
    exit 1
}
$deviceId = ($devices.ToString().Split("`t")[0])
Write-Host "  OK Device: $deviceId" -ForegroundColor Green

# Login to EAS
Write-Host ""
Write-Host "[2/3] Logging into EAS..." -ForegroundColor Yellow
Write-Host "  Username: prem007" -ForegroundColor Cyan
Write-Host "  Email: uchihaprem007k@gmail.com" -ForegroundColor Cyan
Write-Host ""
Write-Host "  NOTE: You'll be prompted for password: bankaixd0" -ForegroundColor Yellow
Write-Host "  Starting login..." -ForegroundColor White

# EAS login (interactive)
eas login

Write-Host ""
Write-Host "[3/3] Building APK locally..." -ForegroundColor Yellow
Write-Host "  This uses Expo's build system (more reliable)" -ForegroundColor White
Write-Host "  Device: $deviceId`n" -ForegroundColor Cyan

# Build locally
eas build --platform android --profile preview --local

# Check for APK and install
Write-Host ""
Write-Host "Checking for built APK..." -ForegroundColor Yellow
$apkFiles = Get-ChildItem -Path "." -Filter "*.apk" -Recurse | Where-Object { $_.LastWriteTime -gt (Get-Date).AddMinutes(-30) } | Sort-Object LastWriteTime -Descending
if ($apkFiles) {
    $latestApk = $apkFiles[0].FullName
    Write-Host "  Found APK: $latestApk" -ForegroundColor Green
    Write-Host "  Installing on device $deviceId..." -ForegroundColor Cyan
    adb -s $deviceId install -r $latestApk
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "========================================" -ForegroundColor Green
        Write-Host "  SUCCESS! PulseX installed!" -ForegroundColor Green
        Write-Host "========================================" -ForegroundColor Green
        Write-Host ""
        Write-Host "Launching app..." -ForegroundColor Cyan
        adb -s $deviceId shell am start -n com.pulsex.app/.MainActivity
    }
} else {
    Write-Host "  APK not found. Check build output above." -ForegroundColor Red
}

Write-Host ""



