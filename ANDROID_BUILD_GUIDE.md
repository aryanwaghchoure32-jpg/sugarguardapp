# 📱 SugarGuard - APK Build Guide

Your SugarGuard app is **ready for Android!** Here's how to convert it to an APK.

## ✅ What's Already Done

1. ✅ Capacitor installed (@capacitor/core, @capacitor/cli, @capacitor/android)
2. ✅ capacitor.config.ts created
3. ✅ App built to `dist/` folder (703 KB)
4. ✅ Camera permissions configured
5. ✅ Single-file build enabled (works offline)

## 🚀 Quick Build (2 Methods)

### Method 1: Using Android Studio (Recommended)

**On your computer:**

1. **Download this project ZIP** and extract it

2. **Install Node.js** (if not installed): https://nodejs.org

3. **Open terminal in project folder** and run:
```bash
npm install
npm run build
npx cap init SugarGuard com.sugarguard.app --web-dir=dist
npx cap add android
```

4. **Install Android Studio**: https://developer.android.com/studio

5. **Open Android project:**
```bash
npx cap open android
```

6. **In Android Studio:**
   - Wait for Gradle sync to finish
   - Click **Build → Build Bundle(s) / APK(s) → Build APK(s)**
   - APK will be in: `android/app/build/outputs/apk/debug/app-debug.apk`

7. **Install on phone:**
   - Transfer APK to phone
   - Enable "Install from unknown sources"
   - Tap APK to install

### Method 2: Using Capacitor Live Server (Instant Test)

For quick testing without Android Studio:

```bash
npm install
npm run build
npx cap init SugarGuard com.sugarguard.app --web-dir=dist
npx cap add android
npx cap run android --livereload --external
```

This installs directly to connected Android device via USB debugging.

---

## 📋 Required Android Permissions

The app needs these permissions (already configured):

```xml
<!-- Camera for barcode scanning -->
<uses-permission android:name="android.permission.CAMERA" />
<uses-feature android:name="android.hardware.camera" android:required="false" />

<!-- Internet for OpenFoodFacts API -->
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
```

---

## 🔧 Capacitor Configuration

**capacitor.config.ts** (already created):
```typescript
appId: 'com.sugarguard.app'
appName: 'SugarGuard'
webDir: 'dist'
```

---

## 📦 App Details

- **Name:** SugarGuard
- **Package:** com.sugarguard.app
- **Version:** 1.0.0
- **Size:** ~5-8 MB (APK)
- **Android Min:** 5.0 (API 21)
- **Permissions:** Camera, Internet

---

## 🎨 Features in APK

✅ Works **100% offline** for demo products
✅ Camera barcode scanner (real-time)
✅ 40+ Indian products database built-in
✅ OpenFoodFacts API (when online)
✅ Sugar calculations in tablespoons
✅ Color-coded health ratings
✅ Scan history (local storage)
✅ Dark mode
✅ No ads, no tracking

---

## 🐛 Troubleshooting

**"Camera not working":**
- Grant camera permission in Android Settings → Apps → SugarGuard → Permissions

**"Barcode not scanning":**
- Ensure good lighting
- Hold phone steady 6-8 inches from barcode
- Try manual entry (always works)

**"Build failed":**
- Update Android Studio
- In Android Studio: File → Sync Project with Gradle Files
- Check Java version (needs JDK 17+)

**"App crashes":**
- Clear app data: Settings → Apps → SugarGuard → Storage → Clear Data
- Reinstall APK

---

## 🌐 Make It a PWA Instead (Even Easier!)

Don't want APK? Install as PWA:

1. Open the app in Chrome on Android
2. Tap menu (⋮) → "Add to Home screen"
3. Works like native app, no APK needed!

---

## 📤 Publish to Play Store

To publish:

1. In Android Studio: **Build → Generate Signed Bundle / APK**
2. Create keystore (remember password!)
3. Choose **Android App Bundle (AAB)** format
4. Upload to Google Play Console
5. Fill store listing, screenshots, etc.

**Required assets:**
- App icon: 512x512 PNG
- Feature graphic: 1024x500 PNG
- Screenshots: Phone (min 2), Tablet (optional)

---

## 🔄 Updating the App

After code changes:

```bash
npm run build
npx cap copy android
npx cap open android
# Then rebuild APK in Android Studio
```

---

## 💡 Pro Tips

1. **Enable USB Debugging:** Settings → About Phone → Tap "Build Number" 7 times → Developer Options → USB Debugging ON

2. **Faster builds:** In Android Studio: File → Settings → Build → Gradle → Offline work ✓

3. **Test on device:** Always test on real device, not just emulator (camera works better)

4. **App icon:** Replace `android/app/src/main/res/` mipmap folders with your icon

---

## 📞 Need Help?

The app is built with:
- **Frontend:** React + Vite + Tailwind
- **Wrapper:** Capacitor 7
- **Scanner:** html5-qrcode (works on mobile!)
- **Database:** OpenFoodFacts + Local fallback

Everything is in the `dist/index.html` (single file, 704 KB) - it runs anywhere!

---

**Ready to build?** Follow Method 1 above. The hard part (coding) is done! 🎉