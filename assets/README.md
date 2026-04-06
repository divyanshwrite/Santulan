# Assets Needed

## Fonts

Place the following font files in `assets/fonts/`:

- `PlusJakartaSans-Regular.ttf`
- `PlusJakartaSans-Medium.ttf`
- `PlusJakartaSans-SemiBold.ttf`
- `PlusJakartaSans-Bold.ttf`

You can download Plus Jakarta Sans from:
- Google Fonts: https://fonts.google.com/specimen/Plus+Jakarta+Sans
- Or use a CDN/have a designer export these weights

## Images

### App Icons
- `icon.png` - App icon (1024x1024px)
- `adaptive-icon.png` - Android adaptive icon (1024x1024px)
- `favicon.png` - Web favicon (48x48px)
- `splash.png` - Splash screen (1284x2778px)
- `notification-icon.png` - Notification icon (96x96px)

### Illustrations

Create illustrations in `assets/illustrations/`:

1. `morning.svg` / `morning.png` - Morning scene with sun
2. `afternoon.svg` / `afternoon.png` - Afternoon/break scene
3. `night.svg` / `night.png` - Night/moon scene
4. `streak-7.svg` - 7-day streak celebration
5. `streak-30.svg` - 30-day streak celebration
6. `onboarding-hero.svg` - Welcome illustration

Style guide:
- Warm, Indian aesthetic
- Use brand colors (terracotta, sage green)
- Friendly, approachable, not clinical
- Flat design with subtle gradients

## Lottie Animations

Place JSON files in `assets/lottie/`:

1. `breathing.json` - Expanding/contracting circle for breathing exercise
2. `streak-celebration.json` - Fire/flame animation for streak milestones
3. `checkin-complete.json` - Completion animation
4. `confetti.json` - Celebration confetti

You can find free Lottie animations at:
- LottieFiles: https://lottiefiles.com/
- Design using After Effects + Bodymovin plugin

## Audio Files

Place in `assets/audio/`:

1. `notification.wav` - Push notification sound
2. `celebration.mp3` - Streak milestone sound
3. `breath-in.mp3` - Breathing exercise inhale sound
4. `breath-out.mp3` - Breathing exercise exhale sound

## Priority

### Critical for MVP
- ✅ Fonts (Plus Jakarta Sans all weights)
- ⚠️ App icons (can use Expo placeholders for development)
- ⚠️ Breathing animation (can use simple Reanimated as fallback)

### Can Launch Without
- Lottie animations (use Reanimated fallback)
- Audio files (use default notification sounds)
- Custom illustrations (use emoji/icons in interim)

## Current Status

All screens are using emoji/text placeholders. Replace these with actual assets before production build.

## Assets TODO

- [ ] Download and add Plus Jakarta Sans fonts
- [ ] Create app icons (use Expo EAS Icon tool if needed)
- [ ] Design onboarding illustrations (or use emoji for MVP)
- [ ] Create breathing circle animation (Reanimated or Lottie)
- [ ] Add notification sound
- [ ] Design streak celebration animations

## Quick Asset Generation

### Using Expo Tools

```bash
# Generate app icon from source
npx expo-icon-maker --icon ./assets/source-icon.png --background #F5F0E8

# Or use EAS Icon
eas icon --icon ./assets/source-icon.png --background #F5F0E8
```

### Placeholder Approach

For MVP, you can:
1. Use emoji throughout (current implementation)
2. Use Expo's default icons
3. Create simple shapes with React Native components
4. Commission illustrations post-MVP

---

**Note**: All asset files should be optimized before production build to reduce app size.
