# Quick Start - Santulan App

## 🚀 5-Minute Setup

### Step 1: Install Dependencies (2-3 min)
```bash
cd "E:\Santulan"
npm install --legacy-peer-deps
```

### Step 2: Temporary Fix for Fonts (1 min)
Open `app/_layout.tsx` and comment out font loading to run without custom fonts:

```typescript
// Line 11-16, comment out:
// const [fontsLoaded, fontError] = useFonts({
//   'PlusJakartaSans': require('../assets/fonts/PlusJakartaSans-Regular.ttf'),
//   ...
// });

// And modify line 26:
// if (!fontsLoaded && !fontError) return null;
// Change to: if (false) return null;
```

### Step 3: Run the App (30 sec)
```bash
npm start
```

Then press `a` for Android or scan QR code with Expo Go app.

### That's it! 🎉

You should see the Santulan welcome screen.

---

## 📦 To Complete Full Setup

### Add Fonts (Optional but Recommended)
1. Download Plus Jakarta Sans from: https://fonts.google.com/specimen/Plus+Jakarta+Sans
2. Extract and copy these files to `assets/fonts/`:
   - `static/PlusJakartaSans-Regular.ttf`
   - `static/PlusJakartaSans-Medium.ttf`
   - `static/PlusJakartaSans-SemiBold.ttf`
   - `static/PlusJakartaSans-Bold.ttf`
3. Uncomment the font code in `app/_layout.tsx`
4. Restart app

### Set Up Firebase (For Backend Features)
See `SETUP.md` step 3 for detailed Firebase setup.

---

## 🧪 Test the App

1. **Onboarding**: Enter your name
2. **Home**: See streak counter and 3 check-in rings
3. **Check-ins**: Complete Subah, Dopahar, Raat
4. **Progress**: View your activity
5. **Profile**: Check settings

## 🐛 Common Issues

**Metro bundler stuck?**
```bash
npx expo start --clear
```

**TypeScript errors?**
- Run without custom fonts (see Step 2)
- Or add `// @ts-ignore` to problematic lines

**App won't launch?**
- Make sure you ran `npm install`
- Try `npx expo start --clear`

---

**Need help?** Check `SETUP.md` for detailed setup guide.
