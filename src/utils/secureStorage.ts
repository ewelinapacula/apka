import * as SecureStore from 'expo-secure-store';

/**
 * Bezpieczne przechowywanie danych wrażliwych
 * Wykorzystuje Expo SecureStore do szyfrowania danych lokalnie
 */
export class SecureStorage {
  /**
   * Bezpiecznie zapisuje dane
   * @param key - Klucz identyfikujący dane
   * @param value - Wartość do zapisania (automatycznie serializowana)
   */
  static async setItem(key: string, value: any): Promise<void> {
    try {
      const serializedValue = typeof value === 'string' ? value : JSON.stringify(value);
      await SecureStore.setItemAsync(key, serializedValue);
    } catch (error) {
      console.error('Secure storage save error:', error);
      throw new Error(`Nie udało się bezpiecznie zapisać danych dla klucza: ${key}`);
    }
  }

  /**
   * Bezpiecznie odczytuje dane
   * @param key - Klucz identyfikujący dane
   * @param parseJson - Czy automatycznie parsować JSON (domyślnie true)
   * @returns Odczytane dane lub null jeśli nie istnieją
   */
  static async getItem(key: string, parseJson = true): Promise<any> {
    try {
      const value = await SecureStore.getItemAsync(key);
      
      if (value === null) {
        return null;
      }

      if (!parseJson) {
        return value;
      }

      try {
        return JSON.parse(value);
      } catch {
        // Jeśli nie da się sparsować jako JSON, zwróć jako string
        return value;
      }
    } catch (error) {
      console.error('Secure storage read error:', error);
      return null;
    }
  }

  /**
   * Usuwa bezpiecznie przechowywane dane
   * @param key - Klucz identyfikujący dane do usunięcia
   */
  static async removeItem(key: string): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.error('Secure storage delete error:', error);
      // Nie rzucamy błędu, bo usuwanie nieistniejącego klucza nie jest krytyczne
    }
  }

  /**
   * Sprawdza czy klucz istnieje w bezpiecznym przechowywaniu
   * @param key - Klucz do sprawdzenia
   * @returns true jeśli klucz istnieje, false w przeciwnym razie
   */
  static async hasItem(key: string): Promise<boolean> {
    try {
      const value = await SecureStore.getItemAsync(key);
      return value !== null;
    } catch (error) {
      console.error('Secure storage check error:', error);
      return false;
    }
  }

  /**
   * Czyści wszystkie dane z bezpiecznego przechowywania
   * UWAGA: Ta operacja usuwa wszystkie bezpiecznie przechowywane dane!
   */
  static async clear(): Promise<void> {
    try {
      // SecureStore nie ma metody clear(), więc musimy ręcznie usuwać znane klucze
      const knownKeys = [
        'user_preferences',
        'app_settings',
        'sensitive_data',
        // Dodaj tutaj inne klucze używane w aplikacji
      ];

      // Użyjemy for...of zamiast Promise.all aby lepiej obsłużyć błędy
      for (const key of knownKeys) {
        try {
          await SecureStore.deleteItemAsync(key);
        } catch (error) {
          console.error(`Error removing key ${key}:`, error);
          throw new Error('Nie udało się wyczyścić bezpiecznego przechowywania');
        }
      }
    } catch (error) {
      if (error instanceof Error && error.message.includes('Nie udało się wyczyścić')) {
        throw error;
      }
      console.error('Secure storage clear error:', error);
      throw new Error('Nie udało się wyczyścić bezpiecznego przechowywania');
    }
  }
}

// Klucze używane w aplikacji - centralizacja dla łatwiejszego zarządzania
export const SECURE_STORAGE_KEYS = {
  USER_PREFERENCES: 'user_preferences',
  APP_SETTINGS: 'app_settings',
  SENSITIVE_DATA: 'sensitive_data',
} as const;