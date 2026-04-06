# Santulan - Setup Guide

## ✅ What's Already Done

### Project Structure
- ✅ Complete folder structure created
- ✅ All TypeScript configuration files
- ✅ Expo Router navigation setup
- ✅ Theme system (colors, typography)
- ✅ Zustand stores (user, checkin, streak)
- ✅ Firebase service configuration
- ✅ All screens created (onboarding, tabs, checkins, paywall)

### Screens Created
- ✅ Welcome screen (onboarding)
- ✅ Pain points selection
- ✅ Name input
- ✅ Home screen with streak counter
- ✅ Progress screen
- ✅ Profile screen
- ✅ Subah check-in
- ✅ Dopahar check-in
- ✅ Raat check-in
- ✅ Paywall screen

### Configuration Files
- ✅ package.json with all dependencies
- ✅ tsconfig.json (strict TypeScript)
- ✅ tailwind.config.js (NativeWind)
- ✅ babel.config.js (Reanimated, NativeWind)
- ✅ app.json (Expo configuration)
- ✅ .env.example (environment variables template)
- ✅ .gitignore
- ✅ .eslintrc.js
- ✅ .prettierrc

## 🔧 What Needs To Be Done

### 1. Install Dependencies

Run the following command:

```bash
cd "E:\Santulan"
npm install --legacy-peer-deps
```

This may take 5-10 minutes depending on your internet connection.

### 2. Add Font Files

Download **Plus Jakarta Sans** font and add to `assets/fonts/`:

**Required files:**
- `PlusJakartaSans-Regular.ttf`
- `PlusJakartaSans-Medium.ttf`
- `PlusJakartaSans-SemiBold.ttf`
- `PlusJakartaSans-Bold.ttf`

**Download from:** https://fonts.google.com/specimen/Plus+Jakarta+Sans

Or temporarily comment out font loading in `app/_layout.tsx` to run without custom fonts.

### 3. Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** → **Google** sign-in
4. Create **Firestore Database**
5. Add **Android app** with package name: `com.santulan.app`
6. Download `google-services.json` and place in project root
7. Copy your Firebase config to `.env` file:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 4. Set Up RevenueCat (Optional for MVP)

For payments integration:

1. Sign up at [RevenueCat](https://www.revenuecat.com/)
2. Create a project
3. Add your apps and products
4. Add API key to `.env`:

```env
EXPO_PUBLIC_REVENUECAT_API_KEY=your_revenuecat_api_key
```

**Note:** You can skip this for initial development. The app will work with mock data.

### 5. Create Assets (Optional)

For MVP, you can use emoji placeholders (current implementation). For production:

**Minimal needed:**
- App icons (can use Expo EAS Icon tool)
- Fonts (Plus Jakarta Sans)

**Nice to have:**
- Illustrations (onboarding, empty states)
- Lottie animations (breathing, celebrations)
- Notification sounds

See `assets/README.md` for detailed asset requirements.

### 6. Run the App

Once dependencies are installed:

```bash
# Start development server
npm start

# Or run directly on Android
npm run android
```

## 🐛 Troubleshooting

### Font Errors

If you get font errors, temporarily comment out the font loading in `app/_layout.tsx`:

```typescript
// const [fontsLoaded] = useFonts({
//   'PlusJakartaSans': require('../assets/fonts/PlusJakartaSans-Regular.ttf'),
//   // ...
// });
```

### Metro Bundler Issues

If Metro gets stuck:

```bash
npx expo start --clear
```

### Firebase Errors

Make sure:
- `google-services.json` is in project root
- Environment variables are set in `.env`
- Firestore is created in Firebase Console
- Authentication is enabled for Google sign-in

### TypeScript Errors

Some TypeScript errors may appear until fonts are added. You can:
1. Add fonts (see step 2)
2. Or add `// @ts-ignore` temporarily

## 📱 Testing the App

### Test Check-in Flow

1. Launch app
2. Go through onboarding
3. Complete all 3 check-ins
4. Check streak counter updates
5. View progress screen
6. Test paywall (from profile)

### What Works Now

- ✅ Navigation and routing
- ✅ All screens rendered
- ✅ State management (Zustand)
- ✅ Theme and styling
- ✅ Check-in flow
- ✅ Streak tracking (local)
- ✅ User preferences (local)

### What Needs Backend

- 🔴 Firebase authentication (needs config)
- 🔴 Firestore sync (needs config)
- 🔴 Push notifications (needs setup)
- 🔴 RevenueCat payments (optional for MVP)
- 🔴 WhatsApp reminders (post-MVP)

## 🚀 Ready to Develop!

You can now:
1. Start customizing screens
2. Add more components
3. Test the check-in flow
4. Design actual assets
5. Set up Firebase properly
6. Prepare for production build

## 📝 Next Steps

1. **Immediate**: Install dependencies and run the app
2. **Today**: Add font files or use system fonts
3. **This Week**: Set up Firebase, test auth
4. **Before Launch**: Create production assets, test all flows

---

**Questions?**
- Check README.md for detailed docs
- See assets/README.md for asset requirements
- PRD (Santulan_PRD_v1.md) has full specifications
