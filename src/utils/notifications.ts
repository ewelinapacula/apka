import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

/**
 * Konfiguracja powiadomień push
 * Zarządza rejestracją, uprawnieniami i wysyłaniem powiadomień
 */

// Konfiguracja zachowania powiadomień
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

/**
 * Rejestruje urządzenie do otrzymywania powiadomień push
 * @returns Token urządzenia lub null w przypadku błędu
 */
export async function registerForPushNotificationsAsync(): Promise<string | null> {
  let token = null;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#007AFF',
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
      console.warn('Nie udało się uzyskać uprawnień do powiadomień');
      return null;
    }
    
    try {
      token = (await Notifications.getExpoPushTokenAsync({
        projectId: Constants.expoConfig?.extra?.eas?.projectId,
      })).data;
      console.log('Push token:', token);
    } catch (error) {
      console.error('Błąd podczas otrzymywania push token:', error);
    }
  } else {
    console.warn('Powiadomienia push działają tylko na fizycznych urządzeniach');
  }

  return token;
}

/**
 * Planuje lokalne powiadomienie
 * @param title - Tytuł powiadomienia
 * @param body - Treść powiadomienia
 * @param trigger - Kiedy wyświetlić powiadomienie
 * @returns ID zaplanowanego powiadomienia
 */
export async function scheduleLocalNotification(
  title: string,
  body: string,
  trigger: Notifications.NotificationTriggerInput,
): Promise<string> {
  try {
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
        color: '#007AFF',
        data: {
          type: 'task_reminder',
          timestamp: Date.now(),
        },
      },
      trigger,
    });
    
    console.log('Zaplanowano powiadomienie:', id);
    return id;
  } catch (error) {
    console.error('Błąd podczas planowania powiadomienia:', error);
    throw new Error('Nie udało się zaplanować powiadomienia');
  }
}

/**
 * Anuluje zaplanowane powiadomienie
 * @param notificationId - ID powiadomienia do anulowania
 */
export async function cancelScheduledNotification(notificationId: string): Promise<void> {
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
    console.log('Anulowano powiadomienie:', notificationId);
  } catch (error) {
    console.error('Błąd podczas anulowania powiadomienia:', error);
  }
}

/**
 * Anuluje wszystkie zaplanowane powiadomienia
 */
export async function cancelAllScheduledNotifications(): Promise<void> {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    console.log('Anulowano wszystkie powiadomienia');
  } catch (error) {
    console.error('Błąd podczas anulowania wszystkich powiadomień:', error);
  }
}

/**
 * Tworzy przypomnienie o zadaniu
 * @param taskTitle - Tytuł zadania
 * @param reminderDate - Data przypomnienia
 * @returns ID zaplanowanego powiadomienia
 */
export async function createTaskReminder(
  taskTitle: string,
  reminderDate: Date,
): Promise<string | null> {
  try {
    const now = new Date();
    
    if (reminderDate <= now) {
      console.warn('Data przypomnienia musi być w przyszłości');
      return null;
    }

    const id = await scheduleLocalNotification(
      'Przypomnienie o zadaniu',
      `Czas na: ${taskTitle}`,
      {
        date: reminderDate,
      },
    );

    return id;
  } catch (error) {
    console.error('Błąd podczas tworzenia przypomnienia:', error);
    return null;
  }
}

/**
 * Wysyła natychmiastowe powiadomienie o ukończeniu zadania
 * @param taskTitle - Tytuł ukończonego zadania
 */
export async function sendTaskCompletionNotification(taskTitle: string): Promise<void> {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Zadanie ukończone! 🎉',
        body: `Gratulacje! Ukończyłeś: ${taskTitle}`,
        sound: true,
        data: {
          type: 'task_completed',
          taskTitle,
        },
      },
      trigger: null, // Natychmiastowe powiadomienie
    });
  } catch (error) {
    console.error('Błąd podczas wysyłania powiadomienia o ukończeniu:', error);
  }
}

/**
 * Pobiera wszystkie zaplanowane powiadomienia
 * @returns Lista zaplanowanych powiadomień
 */
export async function getAllScheduledNotifications(): Promise<Notifications.NotificationRequest[]> {
  try {
    return await Notifications.getAllScheduledNotificationsAsync();
  } catch (error) {
    console.error('Błąd podczas pobierania powiadomień:', error);
    return [];
  }
}

/**
 * Sprawdza status uprawnień do powiadomień
 * @returns Status uprawnień
 */
export async function getNotificationPermissionStatus(): Promise<Notifications.PermissionStatus> {
  try {
    const { status } = await Notifications.getPermissionsAsync();
    return status;
  } catch (error) {
    console.error('Błąd podczas sprawdzania uprawnień:', error);
    return 'undetermined';
  }
}
