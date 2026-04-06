// Date helper functions for check-ins and streaks

export const formatDateKey = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getStartOfDay = (date: Date = new Date()): Date => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

export const getEndOfDay = (date: Date = new Date()): Date => {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
};

export const isToday = (date: Date): boolean => {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

export const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const subtractDays = (date: Date, days: number): Date => {
  return addDays(date, -days);
};

export const getDaysBetween = (startDate: Date, endDate: Date): Date[] => {
  const dates: Date[] = [];
  const current = new Date(startDate);

  while (current <= endDate) {
    dates.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }

  return dates;
};

export const getTimePeriod = (date: Date = new Date()): 'subah' | 'dopahar' | 'raat' => {
  const hour = date.getHours();

  if (hour >= 5 && hour < 12) {
    return 'subah';
  } else if (hour >= 12 && hour < 17) {
    return 'dopahar';
  } else {
    return 'raat';
  }
};

export const getNextCheckinTime = (
  date: Date = new Date(),
  customTimes?: { subah: string; dopahar: string; raat: string }
): Date => {
  const period = getTimePeriod(date);
  const hour = date.getHours();
  const minute = date.getMinutes();

  // Default times (can be overridden by customTimes)
  const defaultTimes = {
    subah: { hour: 7, minute: 30 },
    dopahar: { hour: 13, minute: 0 },
    raat: { hour: 21, minute: 30 }
  };

  let nextTime: Date;

  if (period === 'subah') {
    // Current is morning, next is afternoon
    nextTime = new Date(date);
    nextTime.setHours(defaultTimes.dopahar.hour, defaultTimes.dopahar.minute, 0, 0);
  } else if (period === 'dopahar') {
    // Current is afternoon, next is night
    nextTime = new Date(date);
    nextTime.setHours(defaultTimes.raat.hour, defaultTimes.raat.minute, 0, 0);
  } else {
    // Current is night, next is tomorrow morning
    nextTime = new Date(date);
    nextTime.setDate(nextTime.getDate() + 1);
    nextTime.setHours(defaultTimes.subah.hour, defaultTimes.subah.minute, 0, 0);
  }

  return nextTime;
};

export const getGreeting = (date: Date = new Date()): string => {
  const hour = date.getHours();

  if (hour >= 5 && hour < 12) {
    return 'Subah bakhair';
  } else if (hour >= 12 && hour < 17) {
    return 'Dopahar';
  } else if (hour >= 17 && hour < 21) {
    return 'Sham';
  } else {
    return 'Raat';
  }
};
