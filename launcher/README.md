# Carson Launcher

This is the first native Android application module in CarsonOS-Mobile.

## What it does

- Declares itself as an Android Home app so Android can offer it as the default launcher.
- Queries installed activities that declare the standard launcher category.
- Displays a native Kotlin + Jetpack Compose home screen.
- Opens a simple app drawer and launches selected installed apps.

## Build

Open the repository in Android Studio with Android SDK 35 and JDK 17 installed, or build from a machine with Gradle 8.9:

```bash
gradle :launcher:assembleDebug
```

The resulting debug APK is under `launcher/build/outputs/apk/debug/`.

## Current limitations

This is an installable launcher app, not a complete AOSP system image. It does not replace Android System UI, Settings, framework services, or the kernel. The app drawer currently uses letter tiles rather than adaptive app icons. AOSP product/device integration and a supported device target are separate future steps.
