# Santulan - Daily Mental Wellness App

*"Chill kar, hum saath hain."*

A daily mental wellness check-in app designed for Hindi-belt Indian professionals.

## 🚀 Quick Start

### Prerequisites

- Node.js (v18+)
- npm or yarn
- Expo Go app (for development)
- Android Studio (for Android builds)

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Update `.env` with your Firebase credentials:
```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id

EXPO_PUBLIC_REVENUECAT_API_KEY=your_revenuecat_api_key
```

3. **Download Firebase config files:**

For Firebase setup, download these files from Firebase Console:
- `google-services.json` (Android)
- `GoogleService-Info.plist` (iOS)

Place them in the project root directory.

4. **Start the development server:**
```bash
npm start
```

5. **Run on device:**
```bash
npm run android  # For Android
npm run ios      # For iOS (macOS only)
npm run web      # For web browser
```

## 📁 Project Structure

```
santulan/
├── app/                      # Expo Router screens
│   ├── (onboarding)/         # Onboarding flow
│   ├── (tabs)/              # Tab navigation (Home, Progress, Profile)
│   ├── checkin/             # Check-in screens (subah, dopahar, raat)
│   └── paywall.tsx          # Subscription screen
├── components/              # Reusable components
│   ├── ui/                  # UI components (Button, Card, etc.)
│   ├── checkin/             # Check-in specific components
│   └── animations/          # Animation components
├── store/                   # Zustand state management
│   ├── userStore.ts         # User data and preferences
│   ├── checkinStore.ts      # Daily check-in data
│   └── streakStore.ts       # Streak and progress tracking
├── services/                # External services
│   ├── firebase.ts          # Firebase configuration
│   ├── firestore.ts         # Database operations
│   ├── notifications.ts     # Push notification setup
│   └── revenuecat.ts        # In-app purchases
├── theme/                   # Design system
│   ├── colors.ts            # Color palette
│   └── typography.ts        # Typography system
├── utils/                   # Utility functions
│   ├── copy.ts              # Hinglish copy strings
│   └── dateHelpers.ts       # Date/time utilities
└── assets/                  # Images, fonts, illustrations
    ├── fonts/               # Custom fonts
    ├── illustrations/        # SVG illustrations
    └── lottie/              # Lottie animations
```

## 🎨 Design System

### Colors

- **Background**: `#F5F0E8` (Warm off-white)
- **Primary**: `#C4622D` (Deep terracotta)
- **Accent**: `#7D9B76` (Sage green)
- **Text**: `#2C2C2C` (Dark charcoal)
- **Subah**: `#E8824A` (Morning orange)
- **Raat**: `#5C4A3A` (Night brown)

### Typography

- **Font**: Plus Jakarta Sans
- **Weights**: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)

## 🛠 Tech Stack

- **Framework**: React Native + Expo
- **Navigation**: Expo Router (file-based routing)
- **State Management**: Zustand
- **Backend**: Firebase (Firestore, Auth, Analytics)
- **Payments**: RevenueCat
- **Notifications**: Expo Notifications
- **Styling**: NativeWind (Tailwind for React Native)
- **Animations**: React Native Reanimated + Moti

## 📱 Features

### Daily Check-ins
- **Subah** (Morning): Mood, 3-word intention, energy level
- **Dopahar** (Afternoon): Breathing exercise, stress check, positive note
- **Raat** (Night): Day rating, tomorrow intention, sleep prep

### Progress Tracking
- Weekly mood graph
- Streak counter with milestones
- Monthly AI summary (Pro)
- Activity heatmap

### Monetization
- **Free**: 7-day history, basic streaks, push notifications
- **Pro** (₹99/month or ₹799/year): Unlimited history, monthly AI summary, WhatsApp reminders

## 🔧 Firebase Setup

1. Create a new project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Google Sign-In)
3. Create Firestore database
4. Enable Analytics
5. Add Android app (package: `com.santulan.app`)
6. Download `google-services.json`
7. Place in project root

## 📦 Building for Production

### Android Build

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build APK (for testing)
eas build --platform android --profile preview

# Build for Play Store
eas build --platform android --profile production
```

### Play Store Submission

1. Create app listing on Google Play Console
2. Upload APK/AAB from EAS build
3. Complete store listing with screenshots and description
4. Submit for review

## 🧪 Testing

```bash
# Run tests
npm test

# Run with coverage
npm test -- --coverage
```

## 📝 Notes

- All copy is in Hinglish (Hindi + English mix)
- Target audience: Hindi-belt professionals (25-35 years old)
- Focus on quick check-ins (under 60 seconds each)
- WhatsApp reminders are differentiator (post-MVP feature)

## 🐛 Known Issues

- RevenueCat integration needs completion
- WhatsApp API setup pending (post-MVP)
- Font files need to be added to assets/fonts/

## 🚀 Roadmap

### MVP (v1.0)
- ✅ Project setup
- ✅ Onboarding flow
- ✅ 3 daily check-ins
- ✅ Streak system
- ✅ Progress tracking
- ✅ Paywall integration
- 🚧 Production build
- 🚧 Play Store launch

### Post-MVP
- WhatsApp reminders via Business API
- Monthly AI summaries
- More breathing exercises
- Dark mode
- iOS version

## 👥 Team

Built with ❤️ for the Hindi-belt professional

## 📄 License

Proprietary - All rights reserved

---

**Tagline**: *"Chill kar, hum saath hain."*
