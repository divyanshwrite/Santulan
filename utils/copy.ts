// Hinglish copy strings for the app

export const Copy = {
  // Onboarding
  onboarding: {
    welcome: {
      headline: 'Chill kar, hum saath hain.',
      subtext: 'Roz bas 3 baar. Subah, dopahar, raat.',
      cta: 'Shuru Karte Hain'
    },
    painPoints: {
      headline: 'Aajkal kya feel ho raha hai?',
      options: [
        'Bahut thaka hua',
        'Neend nahi aati',
        'Focus nahi hota',
        'Khud se door feel hota hai',
        'Bas overwhelmed hoon',
        'Sab theek hai par kuch missing hai'
      ],
      cta: 'Aage Bado'
    },
    name: {
      headline: 'Hum tumhe kya bulayein?',
      subcopy: 'Sirf pehla naam, koi formality nahi',
      placeholder: 'Tumhara naam',
      cta: 'Bas itna kaafi hai'
    }
  },

  // Check-ins
  checkin: {
    subah: {
      title: 'Subah Check-in',
      moodLabel: 'Kaisa feel ho raha hai?',
      intentionsLabel: 'Aaj ke 3 shabd',
      intentionsPlaceholder: 'Shaant, Focus, Chai',
      energyLabel: 'Energy level',
      low: 'Low energy',
      high: 'High energy',
      cta: 'Subah set hai ✓'
    },
    dopahar: {
      title: 'Dopahar Check-in',
      breathingLabel: 'Saath breathe karo',
      breathingInstruction: '4 seconds inhale, 4 seconds exhale',
      stressLabel: 'Stress level',
      positiveLabel: 'Kuch acha hua aaj?',
      positivePlaceholder: 'Share karo agar kuch acha hua...',
      cta: 'Done, wapis kaam pe'
    },
    raat: {
      title: 'Raat Check-in',
      dayRatingLabel: 'Aaj kaisa raha?',
      tomorrowLabel: 'Kal ke liye ek cheez',
      tomorrowPlaceholder: 'Ek kaam jo kal karna hai...',
      sleepPrepLabel: 'Aaj neend se pehle',
      sleepPrepOptions: [
        '10 min reading',
        'Light stretching',
        'Bas phone rakh do'
      ],
      cta: 'Achi neend aaye 🌙'
    }
  },

  // Home screen
  home: {
    morning: 'Subah bakhair',
    afternoon: 'Dopahar',
    evening: 'Sham',
    night: 'Raat',
    nextCheckin: 'Next check-in in',
    allComplete: 'Aaj ka sab ho gaya! ✓',
    vibe: 'Aaj ka vibe'
  },

  // Progress
  progress: {
    title: 'Progress',
    weeklyMood: 'Is hafte ka mood',
    streak: 'Streak',
    bestDay: 'Sabse acha din',
    monthlySummary: 'Mahina summary'
  },

  // Profile
  profile: {
    title: 'Profile',
    stats: {
      currentStreak: 'Current Streak',
      longestStreak: 'Longest Streak',
      totalCheckins: 'Total Check-ins'
    },
    reminders: {
      title: 'Reminders',
      subah: 'Subah',
      dopahar: 'Dopahar',
      raat: 'Raat',
      whatsapp: 'WhatsApp Reminder (Pro)'
    },
    language: 'Language',
    subscription: 'Subscription',
    logout: 'Logout'
  },

  // Paywall
  paywall: {
    title: 'Pro try karo',
    headline: '7 din free mein dekha. Agar kaam aaya toh aage bado.',
    freePlan: 'Free',
    proMonthly: '₹99/month',
    proYearly: '₹799/year',
    yearlySavings: '33% bachat',
    features: {
      history: 'Unlimited history',
      summary: 'Monthly AI summary',
      whatsapp: 'WhatsApp reminders'
    },
    cta: 'Pro try karo',
    cancelAnytime: 'Kabhi bhi cancel kar sakte ho',
    trialEnds: 'Trial ends in'
  },

  // Common
  common: {
    back: 'Wapis',
    next: 'Aage',
    done: 'Ho gaya',
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    close: 'Close',
    loading: 'Load ho raha hai...',
    error: 'Kuch gadbad ho gayi',
    retry: 'Phir try karo'
  },

  // Notifications
  notifications: {
    subah: [
      'Ek minute nikal yaar, Subah ka check-in baaki hai',
      'Naya din shuru karo, 2 minute hai bas',
      'Morning routine miss mat kar'
    ],
    dopahar: [
      'Dopahar ho gayi, ek baar saath breathe karte hain',
      'Lunch break pe 1 minute nikalo',
      'Mid-day recharge karo'
    ],
    raat: [
      'Raat ho gayi — aaj kaisa raha?',
      'Neend se pehle 2 minute',
      'Aaj ka din kaisa tha?'
    ]
  }
} as const;

export type CopyKeys = keyof typeof Copy;
