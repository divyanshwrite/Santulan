import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SubahCheckin {
  mood: number; // 1-5
  intentions: string[]; // 3 words
  energy: number; // 1-10
  completedAt: Date;
}

export interface DopaharCheckin {
  stress: number; // 1-5
  positiveNote: string | null;
  completedAt: Date;
}

export interface RaatCheckin {
  dayRating: number; // 1-5
  tomorrowIntention: string;
  sleepPrep: string;
  completedAt: Date;
}

export interface DailyCheckin {
  date: string; // YYYY-MM-DD
  subah: SubahCheckin | null;
  dopahar: DopaharCheckin | null;
  raat: RaatCheckin | null;
  isComplete: boolean;
}

interface CheckinStore {
  todayCheckin: DailyCheckin | null;
  weeklyCheckins: DailyCheckin[];
  isLoading: boolean;

  // Actions
  initTodayCheckin: (date?: string) => void;
  updateSubah: (data: Omit<SubahCheckin, 'completedAt'>) => void;
  updateDopahar: (data: Omit<DopaharCheckin, 'completedAt'>) => void;
  updateRaat: (data: Omit<RaatCheckin, 'completedAt'>) => void;
  setWeeklyCheckins: (checkins: DailyCheckin[]) => void;
  clearTodayCheckin: () => void;
  isCheckinComplete: (period: 'subah' | 'dopahar' | 'raat') => boolean;
  isDayComplete: () => boolean;
}

export const useCheckinStore = create<CheckinStore>()(
  persist(
    (set, get) => ({
      todayCheckin: null,
      weeklyCheckins: [],
      isLoading: false,

      initTodayCheckin: (date) => {
        const today = date || new Date().toISOString().split('T')[0];

        set((state) => {
          // If current checkin is for today, keep it
          if (state.todayCheckin && state.todayCheckin.date === today) {
            return state;
          }

          // Otherwise, create new checkin
          return {
            todayCheckin: {
              date: today,
              subah: null,
              dopahar: null,
              raat: null,
              isComplete: false
            }
          };
        });
      },

      updateSubah: (data) => {
        set((state) => {
          if (!state.todayCheckin) return state;

          const newCheckin: SubahCheckin = {
            ...data,
            completedAt: new Date()
          };

          const updatedToday = {
            ...state.todayCheckin,
            subah: newCheckin,
            isComplete:
              state.todayCheckin.dopahar !== null &&
              state.todayCheckin.raat !== null
          };

          return {
            todayCheckin: updatedToday
          };
        });
      },

      updateDopahar: (data) => {
        set((state) => {
          if (!state.todayCheckin) return state;

          const newCheckin: DopaharCheckin = {
            ...data,
            completedAt: new Date()
          };

          const updatedToday = {
            ...state.todayCheckin,
            dopahar: newCheckin,
            isComplete:
              state.todayCheckin.subah !== null &&
              state.todayCheckin.raat !== null
          };

          return {
            todayCheckin: updatedToday
          };
        });
      },

      updateRaat: (data) => {
        set((state) => {
          if (!state.todayCheckin) return state;

          const newCheckin: RaatCheckin = {
            ...data,
            completedAt: new Date()
          };

          const updatedToday = {
            ...state.todayCheckin,
            raat: newCheckin,
            isComplete:
              state.todayCheckin.subah !== null &&
              state.todayCheckin.dopahar !== null
          };

          return {
            todayCheckin: updatedToday
          };
        });
      },

      setWeeklyCheckins: (checkins) => set({ weeklyCheckins: checkins }),

      clearTodayCheckin: () =>
        set({
          todayCheckin: null
        }),

      isCheckinComplete: (period) => {
        const state = get();
        if (!state.todayCheckin) return false;

        switch (period) {
          case 'subah':
            return state.todayCheckin.subah !== null;
          case 'dopahar':
            return state.todayCheckin.dopahar !== null;
          case 'raat':
            return state.todayCheckin.raat !== null;
          default:
            return false;
        }
      },

      isDayComplete: () => {
        const state = get();
        if (!state.todayCheckin) return false;

        return (
          state.todayCheckin.subah !== null &&
          state.todayCheckin.dopahar !== null &&
          state.todayCheckin.raat !== null
        );
      }
    }),
    {
      name: 'santulan-checkin-storage',
      partialize: (state) => ({
        todayCheckin: state.todayCheckin,
        weeklyCheckins: state.weeklyCheckins
      })
    }
  )
);
