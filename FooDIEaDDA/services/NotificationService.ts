import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

// Behavior when app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      console.log('Failed to get push token for push notification!');
      return;
    }
  } else {
    console.log('Must use physical device for Push Notifications');
  }

  return token;
}

export async function scheduleDailyNotifications() {
  // Clear any existing notifications to avoid duplicates
  await Notifications.cancelAllScheduledNotificationsAsync();

  // 1. Meal Reminder at 1:00 PM (Lunch)
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "🍽️ Lunch Time!",
      body: "Hungry? Check out some quick 15-minute recipes for lunch!",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 13,
      minute: 0,
    },
  });

  // 2. Meal Reminder at 7:00 PM (Dinner)
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "🍲 Dinner Time!",
      body: "Time to prepare a delicious dinner. Let's cook something special!",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 19,
      minute: 0,
    },
  });

  // 3. Random Recipe Suggestion at 10:00 AM
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "👨‍🍳 Daily Recipe Suggestion",
      body: "How about making some amazing Paneer Tikka today? Tap to see the recipe!",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 10,
      minute: 0,
    },
  });
}
