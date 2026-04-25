@echo off
REM SugarGuard APK Builder Script for Windows
echo 🍭 SugarGuard APK Builder
echo =========================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    call npm install
)

REM Build the web app
echo 🔨 Building web app...
call npm run build

REM Check if capacitor config exists
if not exist "capacitor.config.ts" (
    echo ❌ capacitor.config.ts not found!
    pause
    exit /b 1
)

REM Add android platform if not exists
if not exist "android" (
    echo 🤖 Adding Android platform...
    call npx cap add android
) else (
    echo ✅ Android platform already exists
)

REM Copy web assets
echo 📋 Copying web assets...
call npx cap copy android

echo.
echo ✅ Setup complete!
echo.
echo Next steps:
echo 1. Install Android Studio: https://developer.android.com/studio
echo 2. Run: npx cap open android
echo 3. In Android Studio: Build -^> Build APK
echo.
echo APK will be at: android\app\build\outputs\apk\debug\app-debug.apk
echo.
pause