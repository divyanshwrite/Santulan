import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  uid: string;
  name: string;
  language: 'hinglish' | 'english';
  painPoints: string[];
  isPro: boolean;
  proExpiresAt: Date | null;
  currentStreak: number;
  longestStreak: number;
  totalCheckins: number;
  reminderTimes: {
    subah: string; // '07:30'
    dopahar: string; // '13:00'
    raat: string; // '21:30'
  };
  createdAt: Date;
  lastCheckinDate: string | null;
}

interface UserStore {
  user: User | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  setUser: (user: User | null) => void;
  updateProfile: (updates: Partial<User>) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  incrementTotalCheckins: () => void;
  setProStatus: (isPro: boolean, expiresAt?: Date) => void;
  updateReminderTimes: (times: Partial<User['reminderTimes']>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      error: null,

      setUser: (user) => set({ user }),

      updateProfile: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null
        })),

      incrementStreak: () =>
        set((state) => {
          if (!state.user) return state;

          const newStreak = state.user.currentStreak + 1;
          const newLongestStreak = Math.max(newStreak, state.user.longestStreak);

          return {
            user: {
              ...state.user,
              currentStreak: newStreak,
              longestStreak: newLongestStreak
            }
          };
        }),

      resetStreak: () =>
        set((state) => {
          if (!state.user) return state;

          return {
            user: {
              ...state.user,
              currentStreak: 0
            }
          };
        }),

      incrementTotalCheckins: () =>
        set((state) => {
          if (!state.user) return state;

          return {
            user: {
              ...state.user,
              totalCheckins: state.user.totalCheckins + 1
            }
          };
        }),

      setProStatus: (isPro, expiresAt) =>
        set((state) => {
          if (!state.user) return state;

          return {
            user: {
              ...state.user,
              isPro,
              proExpiresAt: expiresAt || null
            }
          };
        }),

      updateReminderTimes: (times) =>
        set((state) => {
          if (!state.user) return state;

          return {
            user: {
              ...state.user,
              reminderTimes: {
                ...state.user.reminderTimes,
                ...times
              }
            }
          };
        }),

      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
      clearError: () => set({ error: null })
    }),
    {
      name: 'santulan-user-storage'
    }
  )
);
