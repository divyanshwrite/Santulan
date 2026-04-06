import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  orderBy,
  limit
} from 'firebase/firestore';
import { db } from './firebase';
import { User, DailyCheckin } from '../store';

// User operations
export const createUserDocument = async (userId: string, userData: Partial<User>) => {
  try {
    const userRef = doc(db, 'users', userId);
    await setDoc(userRef, {
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return true;
  } catch (error) {
    console.error('Error creating user document:', error);
    throw error;
  }
};

export const getUserDocument = async (userId: string): Promise<User | null> => {
  try {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      return userSnap.data() as User;
    }
    return null;
  } catch (error) {
    console.error('Error getting user document:', error);
    throw error;
  }
};

export const updateUserDocument = async (
  userId: string,
  updates: Partial<User>
): Promise<boolean> => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      ...updates,
      updatedAt: new Date()
    });
    return true;
  } catch (error) {
    console.error('Error updating user document:', error);
    throw error;
  }
};

// Check-in operations
export const createDailyCheckin = async (
  userId: string,
  date: string,
  checkinData: DailyCheckin
): Promise<boolean> => {
  try {
    const checkinRef = doc(db, 'checkins', userId, 'daily', date);
    await setDoc(checkinRef, checkinData);
    return true;
  } catch (error) {
    console.error('Error creating daily checkin:', error);
    throw error;
  }
};

export const getDailyCheckin = async (
  userId: string,
  date: string
): Promise<DailyCheckin | null> => {
  try {
    const checkinRef = doc(db, 'checkins', userId, 'daily', date);
    const checkinSnap = await getDoc(checkinRef);

    if (checkinSnap.exists()) {
      return checkinSnap.data() as DailyCheckin;
    }
    return null;
  } catch (error) {
    console.error('Error getting daily checkin:', error);
    throw error;
  }
};

export const updateDailyCheckin = async (
  userId: string,
  date: string,
  updates: Partial<DailyCheckin>
): Promise<boolean> => {
  try {
    const checkinRef = doc(db, 'checkins', userId, 'daily', date);
    await updateDoc(checkinRef, updates);
    return true;
  } catch (error) {
    console.error('Error updating daily checkin:', error);
    throw error;
  }
};

export const getWeeklyCheckins = async (
  userId: string,
  startDate: string,
  endDate: string
): Promise<DailyCheckin[]> => {
  try {
    const checkinsRef = collection(db, 'checkins', userId, 'daily');
    const q = query(
      checkinsRef,
      where('date', '>=', startDate),
      where('date', '<=', endDate),
      orderBy('date', 'asc')
    );

    const querySnapshot = await getDocs(q);
    const checkins: DailyCheckin[] = [];

    querySnapshot.forEach((doc) => {
      checkins.push(doc.data() as DailyCheckin);
    });

    return checkins;
  } catch (error) {
    console.error('Error getting weekly checkins:', error);
    throw error;
  }
};

export const getRecentCheckins = async (
  userId: string,
  days: number = 7
): Promise<DailyCheckin[]> => {
  try {
    const checkinsRef = collection(db, 'checkins', userId, 'daily');
    const q = query(checkinsRef, orderBy('date', 'desc'), limit(days));

    const querySnapshot = await getDocs(q);
    const checkins: DailyCheckin[] = [];

    querySnapshot.forEach((doc) => {
      checkins.push(doc.data() as DailyCheckin);
    });

    return checkins.reverse(); // Return in ascending order
  } catch (error) {
    console.error('Error getting recent checkins:', error);
    throw error;
  }
};

// Streak operations
export const updateStreakData = async (
  userId: string,
  streakData: {
    currentStreak: number;
    longestStreak: number;
    totalCheckins: number;
    lastCheckinDate: string;
  }
): Promise<boolean> => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      ...streakData,
      updatedAt: new Date()
    });
    return true;
  } catch (error) {
    console.error('Error updating streak data:', error);
    throw error;
  }
};
