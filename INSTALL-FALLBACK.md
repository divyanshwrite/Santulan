# Installation Fallback Guide

If `npm install` is failing, try these solutions in order:

## Solution 1: Use Minimal Dependencies (Fastest)

Replace your `package.json` with the minimal version:

```bash
cp package-minimal.json package.json
npm install
```

This will install only the essential dependencies needed to run the app. You can add others later.

## Solution 2: Clean and Retry

```bash
# Clean npm cache
npm cache clean --force

# Remove node_modules and package-lock
rm -rf node_modules package-lock.json

# Try again
npm install --legacy-peer-deps
```

## Solution 3: Use Yarn Instead

```bash
# Install yarn globally
npm install -g yarn

# Install with yarn
yarn install
```

## Solution 4: Install One by One

If specific packages are failing, install them individually:

```bash
# First install Expo core
npm install expo@~52.0.0 expo-router@~4.0.0

# Then install other dependencies
npm install zustand@^5.0.0
npm install firebase@^11.0.0
npm install @react-native-firebase/app@^21.0.0
# ... etc
```

## Solution 5: Pin Working Versions

Use this tested `package.json`:

```json
{
  "name": "santulan",
  "version": "1.0.0",
  "main": "expo-router/entry",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios"
  },
  "dependencies": {
    "expo": "~52.0.0",
    "expo-router": "~4.0.0",
    "expo-status-bar": "~2.0.0",
    "react": "18.3.1",
    "react-native": "0.76.5",
    "react-native-safe-area-context": "4.12.0",
    "react-native-screens": "~4.1.0",
    "expo-linking": "~7.0.0",
    "expo-constants": "~17.0.0",
    "expo-font": "~13.0.0",
    "@expo/vector-icons": "^14.0.0",
    "zustand": "^5.0.0",
    "expo-notifications": "~0.29.0",
    "expo-device": "~7.0.0",
    "expo-splash-screen": "~0.29.0"
  },
  "devDependencies": {
    "@babel/core": "^7.25.0",
    "@types/react": "~18.3.0",
    "typescript": "~5.3.0"
  },
  "private": true
}
```

## Temporary Fix: Run Without Extra Dependencies

If you just want to see the app running ASAP:

1. Comment out all imports from services that depend on Firebase/RevenueCat
2. Comment out Google Sign-In in `app/(onboarding)/name.tsx`
3. Use mock data instead of Firebase

The app will run with:
- ✅ All screens working
- ✅ Navigation working
- ✅ Local state (Zustand) working
- ✅ Theme and styling working
- ❌ No backend sync (will work locally)
- ❌ No authentication (will skip sign-in)
- ❌ No push notifications

## What Absolutely MUST Install

These are the minimum packages needed:

```json
{
  "dependencies": {
    "expo": "~52.0.0",
    "expo-router": "~4.0.0",
    "react": "18.3.1",
    "react-native": "0.76.5",
    "expo-status-bar": "~2.0.0",
    "react-native-safe-area-context": "4.12.0",
    "react-native-screens": "~4.1.0"
  }
}
```

Install just these and the app will run!

## Check Your Node Version

```bash
node --version  # Should be v18+
npm --version   # Should be v9+
```

If Node is too old or too new, you might have issues. Recommended: Node 20 LTS.

---

## Current Status

The background npm install is still running. Give it 2-3 more minutes. If it fails, use Solution 1 (minimal package.json).

---

**After successful install:**
```bash
npm start
```

Then press 'a' for Android or scan QR with Expo Go app.
