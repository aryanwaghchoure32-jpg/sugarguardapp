#!/bin/bash
# SugarGuard APK Builder Script
# Run this on Mac/Linux to set up Android project

echo "🍭 SugarGuard APK Builder"
echo "========================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Build the web app
echo "🔨 Building web app..."
npm run build

# Check if capacitor is initialized
if [ ! -f "capacitor.config.ts" ]; then
    echo "❌ capacitor.config.ts not found!"
    exit 1
fi

# Add android platform if not exists
if [ ! -d "android" ]; then
    echo "🤖 Adding Android platform..."
    npx cap add android
else
    echo "✅ Android platform already exists"
fi

# Copy web assets
echo "📋 Copying web assets..."
npx cap copy android

# Open in Android Studio
echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Install Android Studio: https://developer.android.com/studio"
echo "2. Run: npx cap open android"
echo "3. In Android Studio: Build → Build APK"
echo ""
echo "APK will be at: android/app/build/outputs/apk/debug/app-debug.apk"