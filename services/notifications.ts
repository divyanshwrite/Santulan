import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { Copy } from '../utils/copy';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false
  })
});

// Request permissions
export const requestNotificationPermissions = async (): Promise<boolean> => {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  return finalStatus === 'granted';
};

// Schedule check-in notifications
export const scheduleCheckinNotifications = async (
  reminderTimes: {
    subah: string;
    dopahar: string;
    raat: string;
  }
): Promise<void> => {
  // Cancel all existing notifications first
  await Notifications.cancelAllScheduledNotificationsAsync();

  const { subah, dopahar, raat } = reminderTimes;

  // Schedule Subah notification
  await scheduleNotification('subah', subah, Copy.notifications.subah);

  // Schedule Dopahar notification
  await scheduleNotification('dopahar', dopahar, Copy.notifications.dopahar);

  // Schedule Raat notification
  await scheduleNotification('raat', raat, Copy.notifications.raat);
};

// Helper to schedule individual notification
const scheduleNotification = async (
  type: 'subah' | 'dopahar' | 'raat',
  time: string,
  messages: string[]
): Promise<void> => {
  const [hour, minute] = time.split(':').map(Number);

  // Select random message
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];

  await Notifications.scheduleNotificationAsync({
    content: {
      title: type === 'subah' ? 'Subah Check-in' : type === 'dopahar' ? 'Dopahar Check-in' : 'Raat Check-in',
      body: randomMessage,
      sound: true,
      priority: Notifications.AndroidNotificationPriority.HIGH
    },
    trigger: {
      hour,
      minute,
      repeats: true
    }
  });
};

// Cancel specific notification type
export const cancelNotification = async (type: 'subah' | 'dopahar' | 'raat'): Promise<void> => {
  const allNotifications = await Notifications.getAllScheduledNotificationsAsync();

  for (const notification of allNotifications) {
    const content = notification.content as any;
    if (
      content.title?.toLowerCase().includes(type) ||
      content.body?.toLowerCase().includes(type)
    ) {
      await Notifications.cancelScheduledNotificationAsync(notification.identifier);
    }
  }
};

// Cancel all notifications
export const cancelAllNotifications = async (): Promise<void> => {
  await Notifications.cancelAllScheduledNotificationsAsync();
};

// Get notification channels (Android only)
export const getNotificationChannels = async (): Promise<Notifications.NotificationChannel[]> => {
  if (Platform.OS === 'android') {
    return await Notifications.getNotificationChannelsAsync();
  }
  return [];
};

// Create notification channel (Android)
export const createNotificationChannel = async (): Promise<void> => {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('santulan-checkins', {
      name: 'Santulan Check-ins',
      importance: Notifications.AndroidNotificationImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#C4622D',
      sound: 'notification.wav',
      enableVibrate: true,
      showBadge: false
    });
  }
};

// Get scheduled notifications
export const getScheduledNotifications = async (): Promise<Notifications.NotificationRequest[]> => {
  return await Notifications.getAllScheduledNotificationsAsync();
};

// Check notification permissions status
export const getNotificationPermissions = async (): Promise<{
  granted: boolean;
  canAskAgain: boolean;
}> => {
  const { status, canAskAgain } = await Notifications.getPermissionsAsync();
  return {
    granted: status === 'granted',
    canAskAgain
  };
};
