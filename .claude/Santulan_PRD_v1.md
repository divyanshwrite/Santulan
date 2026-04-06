**SANTULAN**

Product Requirements Document

*"Chill kar, hum saath hain."*

|**Version**|1\.0 — MVP|
| :- | :- |
|**Platform**|Android (React Native + Expo)|
|**Package ID**|com.santulan.app|
|**Target Market**|Hindi-belt India, Tier 1–2 cities|
|**Target Users**|Professionals aged 25–35|
|**Pricing**|Free + Pro ₹99/month or ₹799/year|
|**Status**|Pre-development — Design approved|



# **1. Product Overview**
Santulan is a daily mental wellness check-in app designed specifically for the Hindi-belt Indian professional. Unlike western wellness apps (Calm, Headspace) that feel foreign and clinical, Santulan speaks in Hinglish, respects Indian daily rhythms, and requires only 3 short check-ins per day — Subah, Dopahar, and Raat.

## **1.1 Problem Statement**
The 25–35 year old professional in Lucknow, Jaipur, Indore, and Patna is stressed, sleep-deprived, and emotionally neglected. They have never used a wellness app because every existing solution feels foreign, expensive, or too complicated. Nobody is building for them in their language, at their price point, with their lifestyle in mind.

## **1.2 Solution**
Three daily check-ins. One streak to maintain. One WhatsApp reminder they will actually open. Hinglish copy that sounds like a friend, not a therapist. Priced at ₹99/month — less than a chai per day.

## **1.3 Core Value Proposition**
- Only wellness app with Hinglish-first UI
- WhatsApp reminders instead of ignored push notifications
- 3 check-ins structured around Indian day — Subah, Dopahar, Raat
- ₹99/month — accessible for Tier 2 city income levels
- No spiritual/guru framing — purely practical and warm


# **2. Target Users**
## **2.1 Primary Persona**

|**Name**|Rahul / Priya|
| :- | :- |
|**Age**|26–34|
|**Location**|Lucknow, Jaipur, Indore, Bhopal, Patna, Nagpur|
|**Occupation**|Mid-level corporate, small business owner, govt employee|
|**Income**|₹30,000–₹80,000/month|
|**Phone**|Android, mid-range (Samsung M-series, Redmi)|
|**Apps Used**|WhatsApp, Instagram, YouTube, Google Pay|
|**Pain Points**|Work stress, poor sleep, no time for self-care|
|**Language**|Thinks in Hindi, types in Hinglish|

## **2.2 Secondary Persona**
Urban college students (21–25) who are anxious about career, exams, relationships. Same language preference, higher price sensitivity — free tier users who may convert later.


# **3. Feature List**
## **3.1 Onboarding (3 Screens)**
**Screen 1 — Welcome**

- Warm illustration — morning scene, Indian aesthetic
- Headline: "Chill kar, hum saath hain."
- Subtext: "Roz bas 3 baar. Subah, dopahar, raat."
- CTA Button: "Shuru Karte Hain"

**Screen 2 — Pain Point Selection**

- Headline: "Aajkal kya feel ho raha hai?"
- Multi-select chip grid (not radio buttons — critical)
- Options: Bahut thaka hua / Neend nahi aati / Focus nahi hota / Khud se door feel hota hai / Bas overwhelmed hoon / Sab theek hai par kuch missing hai
- CTA: "Aage Bado"

**Screen 3 — Name Input**

- Casual copy: "Hum tumhe kya bulayein?"
- Single first name input — no last name, no phone, no email at this step
- Sub-copy: "Sirf pehla naam, koi formality nahi"
- CTA: "Bas itna kaafi hai"
- After name: Google Sign-In prompt for account creation

## **3.2 Core Check-ins**
**Subah Check-in (Morning)**

- Mood selection — 5 emoji tap row
- Three-word intention — 3 short pill inputs (e.g., Shaant, Focus, Chai)
- Energy slider — moon icon left, sun icon right
- Completion CTA: "Subah set hai ✓"
- Estimated time: 45–60 seconds max

**Dopahar Check-in (Afternoon)**

- Breathing exercise — animated pulsing circle, 45-second guided breath
- Stress pulse — 5 emoji tap scale
- Optional: "Kuch acha hua?" — one positive thing, text input
- CTA: "Done, wapis kaam pe"
- Estimated time: 60–90 seconds max

**Raat Check-in (Night)**

- Day rating — illustrated face scale 1–5 (NOT stars)
- "Kal ke liye ek cheez" — single line tomorrow intention
- Sleep prep choice — 3 options: 10 min reading / Light stretching / Bas phone rakh do
- CTA: "Achi neend aaye 🌙"
- Estimated time: 60 seconds max

## **3.3 Home Screen**
- Greeting: "Subah bakhair, [Name] ☀️" with date
- Three completion rings — Subah / Dopahar / Raat
- Streak counter — large, prominent, with flame emoji
- "Aaj ka vibe" — one auto-generated line based on mood data
- Next check-in timer — subtle countdown
- Bottom nav: Home / Progress / Profile

## **3.4 Progress Screen**
- Weekly mood graph — 7 dots, smooth curve, terracotta color
- Streak heatmap calendar — GitHub style, sage green fills
- "Sabse acha din is hafte" highlight card
- Monthly summary card — auto-generated one paragraph (Pro only)

## **3.5 Profile Screen**
- Name + emoji avatar (no photo upload in MVP)
- Stats row: Current streak / Longest streak / Total check-ins
- Reminder settings: Custom time for each check-in
- WhatsApp reminder toggle (Pro feature)
- Language toggle: Hinglish / English
- Subscription status chip

## **3.6 Paywall**
- No fake urgency copy
- Headline: "7 din free mein dekha. Agar kaam aaya toh aage bado."
- Free plan: 7-day history, basic streaks, push notifications
- Pro plan ₹99/month or ₹799/year: Unlimited history, monthly AI summary, WhatsApp reminders
- CTA: "Pro try karo" with sub-copy "Kabhi bhi cancel kar sakte ho"
- Do NOT show ₹0 for free plan — just say 'Free'


# **4. Tech Stack**

|**Layer**|**Technology**|**Why**|**Priority**|
| :- | :- | :- | :- |
|Framework|React Native + Expo|Already known from Jobyaan|P0|
|Language|TypeScript (strict)|Type safety, no runtime surprises|P0|
|Navigation|Expo Router|File-based, cleaner structure|P0|
|State|Zustand|Lightweight, no Redux overhead|P0|
|Backend|Firebase Firestore|Realtime, known infra|P0|
|Auth|Firebase Auth (Google)|One-tap sign in|P0|
|Analytics|Firebase Analytics|Known, free tier sufficient|P0|
|Animations|Reanimated 3 + Moti|Breathing circle, ring fills|P0|
|Lottie|expo-lottie|Streak milestone celebrations|P1|
|Payments|RevenueCat|Handles Play Store billing|P0|
|Notifications|Expo Notifications|Subah/Dopahar/Raat reminders|P0|
|WhatsApp API|Meta WhatsApp Business|Differentiator — post MVP|P2|
|Styling|NativeWind|Tailwind for RN, fast iteration|P0|
|Local Storage|MMKV|Fast key-value for onboarding state|P1|
|Funnel Tracking|Mixpanel (free tier)|Paywall conversion analysis|P1|


# **5. Design System**
## **5.1 Color Palette**

|**Token**|**Hex**|**Usage**|**Notes**|
| :- | :- | :- | :- |
|background|#F5F0E8|All screen backgrounds|Warm off-white, never pure white|
|primary|#C4622D|CTAs, active states, headers|Deep terracotta|
|accent|#7D9B76|Progress, positive states|Muted sage green|
|text|#2C2C2C|All body text|Dark charcoal, never pure black|
|textLight|#8A8A8A|Captions, sub-copy|Muted grey|
|card|#EDE8DF|Card backgrounds|Slightly darker than bg|
|subah|#E8824A|Morning check-in tones|Warm energizing orange|
|raat|#5C4A3A|Night check-in tones|Dark warm brown|
|white|#FDFAF5|Pure white elements|Slightly warm white|

## **5.2 Typography**
- Font family: Plus Jakarta Sans (all weights)
- Headings: 700 Bold — large, confident
- Body: 400 Regular — clean, readable
- Labels/Captions: 500 Medium
- No decorative fonts. No cursive. No spa-menu vibes.

## **5.3 Spacing & Layout**
- Base unit: 4px
- Screen horizontal padding: 20px
- Card border radius: 16px
- Button border radius: 12px
- Bottom nav height: 60px
- All buttons: full width, 52px height minimum for thumb reach

## **5.4 Animation Specs**
- Screen transitions: Slide (not fade) — 250ms
- Button tap: Scale 0.97 + haptic — 150ms
- Check-in ring fill: Arc animation — 600ms ease-out
- Breathing circle: Expand 4s / Contract 4s loop — infinite
- Streak counter update: Bounce scale 1.0 → 1.2 → 1.0 — 400ms
- Lottie celebration: On streak milestone (7, 14, 30 days)
- Max animation duration: 600ms for any interactive element


# **6. Project Structure**
santulan/ ├── app/                        # Expo Router screens │   ├── (onboarding)/ │   │   ├── welcome.tsx │   │   ├── painpoints.tsx │   │   └── name.tsx │   ├── (tabs)/ │   │   ├── home.tsx │   │   ├── progress.tsx │   │   └── profile.tsx │   ├── checkin/ │   │   ├── subah.tsx │   │   ├── dopahar.tsx │   │   └── raat.tsx │   └── paywall.tsx ├── components/ │   ├── ui/                     # Buttons, cards, inputs │   ├── checkin/                # Check-in specific components │   └── animations/             # Breathing circle, rings ├── store/                      # Zustand stores │   ├── userStore.ts │   ├── checkinStore.ts │   └── streakStore.ts ├── services/ │   ├── firebase.ts │   ├── notifications.ts │   └── revenuecat.ts ├── theme/ │   ├── colors.ts │   └── typography.ts ├── utils/ │   ├── dateHelpers.ts │   └── copy.ts                 # All Hinglish strings └── assets/     ├── illustrations/     └── lottie/


# **7. Screen Flow & Navigation**
## **7.1 First Launch Flow**
Welcome → Pain Points → Name → Google Sign-In → Home

## **7.2 Daily Flow**
Home → Subah check-in (morning) → Home → Dopahar check-in (afternoon) → Home → Raat check-in (night) → Home (all rings complete)

## **7.3 Paywall Trigger Points**
- Day 8 onwards — history locked behind Pro
- Monthly summary screen — Pro only
- WhatsApp reminder toggle — Pro only
- Never interrupt an active check-in with paywall

## **7.4 Notification Strategy**
- Subah: User-set time (default 7:30 AM)
- Dopahar: User-set time (default 1:00 PM)
- Raat: User-set time (default 9:30 PM)
- Copy rotates — never the same message twice in a week
- WhatsApp: Same schedule but via WhatsApp Business API (Pro)
- Notification copy examples: "Ek minute nikal yaar, Subah ka check-in baaki hai" / "Dopahar ho gayi, ek baar saath breathe karte hain" / "Raat ho gayi — aaj kaisa raha?"


# **8. Firebase / Firestore Schema**
## **8.1 Users Collection**
users/{uid}   ├── name: string   ├── createdAt: timestamp   ├── language: 'hinglish' | 'english'   ├── painPoints: string[]   ├── isPro: boolean   ├── proExpiresAt: timestamp | null   ├── currentStreak: number   ├── longestStreak: number   ├── totalCheckins: number   └── reminderTimes:       ├── subah: string   // '07:30'       ├── dopahar: string // '13:00'       └── raat: string    // '21:30'

## **8.2 Checkins Collection**
checkins/{uid}/daily/{YYYY-MM-DD}   ├── subah:   │   ├── mood: number (1-5)   │   ├── intentions: string[] (3 words)   │   ├── energy: number (1-10)   │   └── completedAt: timestamp   ├── dopahar:   │   ├── stress: number (1-5)   │   ├── positiveNote: string | null   │   └── completedAt: timestamp   └── raat:       ├── dayRating: number (1-5)       ├── tomorrowIntention: string       ├── sleepPrep: string       └── completedAt: timestamp


# **9. Build Timeline**

|**Phase**|**What**|**Duration**|**Output**|
| :- | :- | :- | :- |
|Phase 0|Project setup, folder structure, theme, fonts, Firebase init|Day 1 (4–5 hrs)|Runnable blank app|
|Phase 1|Onboarding 3 screens, Google Auth, Firestore user creation|Day 1–2|Working onboarding|
|Phase 2|Home screen, 3 check-in screens, Firestore write|Day 2–3|Core loop working|
|Phase 3|Streak logic, local state, completion rings animation|Day 4–5|Streak system live|
|Phase 4|Notifications setup, reminder settings|Day 6|Reminders working|
|Phase 5|Progress screen — graph + heatmap|Day 7–8|Progress screen done|
|Phase 6|RevenueCat paywall, Pro feature gates|Day 9–10|Monetization live|
|Phase 7|Polish — animations, haptics, copy review|Day 11–12|Production feel|
|Phase 8|EAS Build, Play Store listing, screenshots|Day 13–14|Submitted to store|


# **10. Monetization Strategy**
## **10.1 Pricing**

|**Free Tier**|7-day check-in history, basic streaks, push notifications|
| :- | :- |
|**Pro Monthly**|₹99/month — all history, monthly AI summary, WhatsApp reminders|
|**Pro Annual**|₹799/year — same as monthly but 33% cheaper (push this)|
|**Free Trial**|7 days full Pro access — no credit card required|
|**Payment**|Google Play Billing via RevenueCat|

## **10.2 Conversion Strategy**
- Paywall triggered on Day 8 — user has formed habit, now invested
- Never interrupt check-in flow with paywall
- Monthly summary screen previewed but blurred — upgrade to see
- WhatsApp reminder toggle visible but locked — strong Pro pull
- Annual plan shown first — monthly below as alternative


# **11. Go-To-Market Plan**
## **11.1 Launch Channels (Zero Budget)**
- Reddit: r/india, r/IndianWorkplace, r/mentalhealthindia — genuine posts, not spam
- Instagram Reels — Hinglish meme content about work stress, burnout, Monday feels
- WhatsApp groups — professional groups, college alumni, one good forward = organic spread
- Product Hunt — launch page for international visibility
- LinkedIn — target HR professionals, team leads, corporate wellness angle

## **11.2 Paid Ads (₹3,000–₹5,000 test budget)**
- Platform: Instagram and Facebook only — not Google Ads
- Targeting: Tier 1–2 cities, age 24–35, interests: productivity, self-improvement, mental health
- Creative format: Reels-style, Hinglish copy, meme aesthetic — NOT polished brand ads
- Budget: ₹200/day, 15–20 days, test 3 creatives minimum
- KPI: Cost per install under ₹15, Day-7 retention above 20%

## **11.3 Play Store Optimization**
- Title: Santulan - Daily Self Care
- Short description in Hinglish: "Roz 3 baar. Subah dopahar raat. Apna khayal rakho."
- Screenshots: Show Hinglish UI prominently — this is your differentiator
- Category: Health & Fitness
- Keywords: mental health, self care, wellness, Hindi, stress relief, mood tracker


# **12. Success Metrics**

|**Metric**|**Week 1 Target**|**Month 1 Target**|**Month 3 Target**|
| :- | :- | :- | :- |
|Total Installs|100+|500+|5,000+|
|Day-1 Retention|> 50%|> 50%|> 55%|
|Day-7 Retention|> 20%|> 25%|> 30%|
|Daily Check-in Rate|> 40%|> 45%|> 50%|
|Streak 7+ days|N/A|> 15% of actives|> 20% of actives|
|Pro Conversion|N/A|> 3%|> 5%|
|Play Store Rating|N/A|> 4.0|> 4.2|


# **13. What NOT To Build (MVP Scope Guard)**
These are explicitly out of scope for V1. Do not add them no matter how tempting.

- Dark mode — added complexity, ship later
- Social features — no friends, no sharing, no community
- In-app chat or AI therapist — not a therapy app
- Apple iOS version — Android first, always
- Meditation audio content — too much storage, licensing issues
- Full Hindi mode — Hinglish only for now
- Wearable integration — post-product-market-fit
- Widgets — Android widget support is complex, V2
- Detailed analytics dashboard — keep progress screen simple
- Referral system — build after you have users who love it


# **14. Known Risks & Mitigations**

|**Risk**|**Likelihood**|**Impact**|**Mitigation**|
| :- | :- | :- | :- |
|Users don't form 3x daily check-in habit|High|High|Make each check-in under 60 sec. No exceptions.|
|WhatsApp API approval delay|Medium|Medium|Launch with push notifications. WhatsApp is V2.|
|Low paid conversion at ₹99|Medium|High|Test ₹49/month price point in month 2|
|Play Store rejection|Low|High|Follow all policies, no fake reviews, honest copy|
|Saturated market perception|High|Medium|Hinglish is the moat. Stay laser focused on it.|
|Solo dev bandwidth|High|High|Strict scope guard. Nothing outside this PRD for V1.|


**SANTULAN — PRD v1.0**

*Build it. Ship it. Iterate. Chill kar.*
