import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Configure how notifications are handled
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const ALARM_STORAGE_KEY = '@alarms';

export const scheduleAlarm = async (alarm) => {
  try {
    const { time, difficulty, sound, repeat } = alarm;
    
    // Calculate trigger time
    const now = new Date();
    const triggerDate = new Date(time);
    
    // If time is in the past, schedule for tomorrow
    if (triggerDate < now) {
      triggerDate.setDate(triggerDate.getDate() + 1);
    }

    const seconds = Math.floor((triggerDate.getTime() - now.getTime()) / 1000);

    // Schedule notification
    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: "Math Alarm! 🎯",
        body: `Time to wake up! Solve the math problem to stop the alarm.`,
        sound: sound || true,
        data: {
          alarmId: alarm.id,
          difficulty,
        },
      },
      trigger: {
        seconds: seconds > 0 ? seconds : 1,
        repeats: repeat || false,
      },
    });

    // Save alarm
    const alarms = await getStoredAlarms();
    alarm.notificationId = notificationId;
    alarm.status = 'active';
    alarms.push(alarm);
    await AsyncStorage.setItem(ALARM_STORAGE_KEY, JSON.stringify(alarms));

    return notificationId;
  } catch (error) {
    console.error('Error scheduling alarm:', error);
    throw error;
  }
};

export const cancelAlarm = async (notificationId) => {
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
    
    // Remove from storage
    const alarms = await getStoredAlarms();
    const updatedAlarms = alarms.filter(alarm => alarm.notificationId !== notificationId);
    await AsyncStorage.setItem(ALARM_STORAGE_KEY, JSON.stringify(updatedAlarms));
  } catch (error) {
    console.error('Error canceling alarm:', error);
    throw error;
  }
};

export const getStoredAlarms = async () => {
  try {
    const stored = await AsyncStorage.getItem(ALARM_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error getting stored alarms:', error);
    return [];
  }
};

export const requestPermissions = async () => {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  
  if (finalStatus !== 'granted') {
    alert('Permission for notifications is required!');
    return false;
  }
  
  return true;
};

export default {
  scheduleAlarm,
  cancelAlarm,
  getStoredAlarms,
  requestPermissions,
};
