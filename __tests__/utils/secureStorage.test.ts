import { SecureStorage, SECURE_STORAGE_KEYS } from '../../src/utils/secureStorage';

import * as SecureStore from 'expo-secure-store';

// Mock Expo SecureStore
jest.mock('expo-secure-store', () => ({
  setItemAsync: jest.fn(),
  getItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

describe('SecureStorage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('setItem', () => {
    it('should store string value', async () => {
      const mockSetItemAsync = SecureStore.setItemAsync as jest.Mock;
      mockSetItemAsync.mockResolvedValue(undefined);

      await SecureStorage.setItem('test-key', 'test-value');

      expect(mockSetItemAsync).toHaveBeenCalledWith('test-key', 'test-value');
    });

    it('should stringify object values', async () => {
      const mockSetItemAsync = SecureStore.setItemAsync as jest.Mock;
      mockSetItemAsync.mockResolvedValue(undefined);

      const testObject = { name: 'test', value: 123 };
      await SecureStorage.setItem('test-key', testObject);

      expect(mockSetItemAsync).toHaveBeenCalledWith(
        'test-key', 
        JSON.stringify(testObject)
      );
    });

    it('should throw error when storage fails', async () => {
      const mockSetItemAsync = SecureStore.setItemAsync as jest.Mock;
      mockSetItemAsync.mockRejectedValue(new Error('Storage error'));

      await expect(SecureStorage.setItem('test-key', 'test-value'))
        .rejects.toThrow('Nie udało się bezpiecznie zapisać danych dla klucza: test-key');
    });
  });

  describe('getItem', () => {
    it('should return null for non-existing key', async () => {
      const mockGetItemAsync = SecureStore.getItemAsync as jest.Mock;
      mockGetItemAsync.mockResolvedValue(null);

      const result = await SecureStorage.getItem('non-existing-key');

      expect(result).toBeNull();
      expect(mockGetItemAsync).toHaveBeenCalledWith('non-existing-key');
    });

    it('should return parsed JSON object', async () => {
      const mockGetItemAsync = SecureStore.getItemAsync as jest.Mock;
      const testObject = { name: 'test', value: 123 };
      mockGetItemAsync.mockResolvedValue(JSON.stringify(testObject));

      const result = await SecureStorage.getItem('test-key');

      expect(result).toEqual(testObject);
    });

    it('should return string when parseJson is false', async () => {
      const mockGetItemAsync = SecureStore.getItemAsync as jest.Mock;
      mockGetItemAsync.mockResolvedValue('test-string');

      const result = await SecureStorage.getItem('test-key', false);

      expect(result).toBe('test-string');
    });

    it('should return string when JSON parse fails', async () => {
      const mockGetItemAsync = SecureStore.getItemAsync as jest.Mock;
      mockGetItemAsync.mockResolvedValue('invalid-json');

      const result = await SecureStorage.getItem('test-key');

      expect(result).toBe('invalid-json');
    });

    it('should return null on storage error', async () => {
      const mockGetItemAsync = SecureStore.getItemAsync as jest.Mock;
      mockGetItemAsync.mockRejectedValue(new Error('Storage error'));

      const result = await SecureStorage.getItem('test-key');

      expect(result).toBeNull();
    });
  });

  describe('removeItem', () => {
    it('should remove item successfully', async () => {
      const mockDeleteItemAsync = SecureStore.deleteItemAsync as jest.Mock;
      mockDeleteItemAsync.mockResolvedValue(undefined);

      await SecureStorage.removeItem('test-key');

      expect(mockDeleteItemAsync).toHaveBeenCalledWith('test-key');
    });

    it('should not throw error when removal fails', async () => {
      const mockDeleteItemAsync = SecureStore.deleteItemAsync as jest.Mock;
      mockDeleteItemAsync.mockRejectedValue(new Error('Storage error'));

      await expect(SecureStorage.removeItem('test-key')).resolves.toBeUndefined();
    });
  });

  describe('hasItem', () => {
    it('should return true when item exists', async () => {
      const mockGetItemAsync = SecureStore.getItemAsync as jest.Mock;
      mockGetItemAsync.mockResolvedValue('some-value');

      const result = await SecureStorage.hasItem('test-key');

      expect(result).toBe(true);
    });

    it('should return false when item does not exist', async () => {
      const mockGetItemAsync = SecureStore.getItemAsync as jest.Mock;
      mockGetItemAsync.mockResolvedValue(null);

      const result = await SecureStorage.hasItem('test-key');

      expect(result).toBe(false);
    });

    it('should return false on storage error', async () => {
      const mockGetItemAsync = SecureStore.getItemAsync as jest.Mock;
      mockGetItemAsync.mockRejectedValue(new Error('Storage error'));

      const result = await SecureStorage.hasItem('test-key');

      expect(result).toBe(false);
    });
  });

  describe('clear', () => {
    it('should remove all known keys', async () => {
      const mockDeleteItemAsync = SecureStore.deleteItemAsync as jest.Mock;
      mockDeleteItemAsync.mockResolvedValue(undefined);

      await SecureStorage.clear();

      expect(mockDeleteItemAsync).toHaveBeenCalledTimes(3); // Liczba kluczy w SECURE_STORAGE_KEYS
      expect(mockDeleteItemAsync).toHaveBeenCalledWith('user_preferences');
      expect(mockDeleteItemAsync).toHaveBeenCalledWith('app_settings');
      expect(mockDeleteItemAsync).toHaveBeenCalledWith('sensitive_data');
    });

    it('should handle errors during clear operation', async () => {
      // Mock console.error to avoid noise in test output
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      
      const mockDeleteItemAsync = SecureStore.deleteItemAsync as jest.Mock;
      // Pierwszy klucz się powiedzie, drugi nie
      mockDeleteItemAsync
        .mockResolvedValueOnce(undefined) // user_preferences - success
        .mockRejectedValueOnce(new Error('Storage error')); // app_settings - fail

      await expect(SecureStorage.clear())
        .rejects.toThrow('Nie udało się wyczyścić bezpiecznego przechowywania');

      // Sprawdź czy próbował usunąć pierwszy klucz
      expect(mockDeleteItemAsync).toHaveBeenCalledWith('user_preferences');
      expect(mockDeleteItemAsync).toHaveBeenCalledWith('app_settings');
      
      consoleSpy.mockRestore();
    });
  });

  describe('SECURE_STORAGE_KEYS', () => {
    it('should contain expected keys', () => {
      expect(SECURE_STORAGE_KEYS).toEqual({
        USER_PREFERENCES: 'user_preferences',
        APP_SETTINGS: 'app_settings',
        SENSITIVE_DATA: 'sensitive_data',
      });
    });
  });
});