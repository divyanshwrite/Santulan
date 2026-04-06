import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCheckinDate: string | null; // YYYY-MM-DD
  totalCheckins: number;
  checkinHistory: {
    date: string; // YYYY-MM-DD
    complete: boolean;
  }[];
  streakMilestones: number[]; // [7, 14, 30, 60, 90, 180, 365]
  achievedMilestones: number[];
}

interface StreakStore {
  streakData: StreakData;
  isLoading: boolean;

  // Actions
  updateStreak: (date: string, complete: boolean) => void;
  checkAndResetStreak: (currentDate: string) => void;
  getTotalDaysActive: () => number;
  getWeeklyActivity: () => boolean[]; // Last 7 days
  getMonthlyActivity: () => number[]; // Last 30 days count
  isMilestoneAchieved: (milestone: number) => boolean;
  getNextMilestone: () => number;
}

export const useStreakStore = create<StreakStore>()(
  persist(
    (set, get) => ({
      streakData: {
        currentStreak: 0,
        longestStreak: 0,
        lastCheckinDate: null,
        totalCheckins: 0,
        checkinHistory: [],
        streakMilestones: [7, 14, 30, 60, 90, 180, 365],
        achievedMilestones: []
      },
      isLoading: false,

      updateStreak: (date, complete) => {
        set((state) => {
          const { streakData } = state;
          const history = [...streakData.checkinHistory];

          // Check if date already exists
          const existingIndex = history.findIndex((h) => h.date === date);

          if (existingIndex >= 0) {
            // Update existing
            history[existingIndex] = { date, complete };
          } else {
            // Add new
            history.push({ date, complete });
          }

          // Sort by date
          history.sort((a, b) => a.date.localeCompare(b.date));

          // Calculate current streak
          let currentStreak = 0;
          const today = new Date();
          const checkDate = new Date(date);

          // Check if this checkin is for today or yesterday
          const daysDiff = Math.floor(
            (today.getTime() - checkDate.getTime()) / (1000 * 60 * 60 * 24)
          );

          if (daysDiff <= 1 && complete) {
            // Count consecutive complete days backwards from today
            currentStreak = 1;
            for (let i = history.length - 1; i >= 0; i--) {
              const entry = history[i];
              if (!entry.complete) break;

              const entryDate = new Date(entry.date);
              const prevEntry = history[i - 1];

              if (prevEntry && prevEntry.complete) {
                const prevDate = new Date(prevEntry.date);
                const dayDiff = Math.floor(
                  (entryDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
                );

                if (dayDiff === 1) {
                  currentStreak++;
                } else {
                  break;
                }
              } else {
                break;
              }
            }
          }

          // Calculate total checkins
          const totalCheckins = history.filter((h) => h.complete).length;

          // Calculate longest streak
          let longestStreak = streakData.longestStreak;
          if (currentStreak > longestStreak) {
            longestStreak = currentStreak;
          }

          // Check for new milestones
          const achievedMilestones = [...streakData.achievedMilestones];
          streakData.streakMilestones.forEach((milestone) => {
            if (currentStreak >= milestone && !achievedMilestones.includes(milestone)) {
              achievedMilestones.push(milestone);
            }
          });

          return {
            streakData: {
              ...streakData,
              currentStreak,
              longestStreak,
              totalCheckins,
              lastCheckinDate: date,
              checkinHistory: history,
              achievedMilestones: achievedMilestones.sort((a, b) => a - b)
            }
          };
        });
      },

      checkAndResetStreak: (currentDate) => {
        set((state) => {
          const { streakData } = state;
          if (!streakData.lastCheckinDate) return state;

          const lastCheckin = new Date(streakData.lastCheckinDate);
          const current = new Date(currentDate);
          const daysDiff = Math.floor(
            (current.getTime() - lastCheckin.getTime()) / (1000 * 60 * 60 * 24)
          );

          // Reset streak if gap > 1 day
          if (daysDiff > 1) {
            return {
              streakData: {
                ...streakData,
                currentStreak: 0
              }
            };
          }

          return state;
        });
      },

      getTotalDaysActive: () => {
        const { streakData } = get();
        return streakData.checkinHistory.filter((h) => h.complete).length;
      },

      getWeeklyActivity: () => {
        const { streakData } = get();
        const weeklyActivity: boolean[] = [];

        for (let i = 6; i >= 0; i--) {
          const date = new Date();
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split('T')[0];

          const entry = streakData.checkinHistory.find((h) => h.date === dateStr);
          weeklyActivity.push(entry?.complete || false);
        }

        return weeklyActivity;
      },

      getMonthlyActivity: () => {
        const { streakData } = get();
        const monthlyActivity: number[] = [];

        for (let i = 29; i >= 0; i--) {
          const date = new Date();
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split('T')[0];

          const entry = streakData.checkinHistory.find((h) => h.date === dateStr);
          monthlyActivity.push(entry?.complete ? 1 : 0);
        }

        return monthlyActivity;
      },

      isMilestoneAchieved: (milestone) => {
        const { streakData } = get();
        return streakData.achievedMilestones.includes(milestone);
      },

      getNextMilestone: () => {
        const { streakData } = get();
        const { currentStreak, streakMilestones } = streakData;

        for (const milestone of streakMilestones) {
          if (currentStreak < milestone) {
            return milestone;
          }
        }

        return 365; // Max milestone
      }
    }),
    {
      name: 'santulan-streak-storage'
    }
  )
);
