import {
  validateTaskTitle,
  validateTaskDescription,
  validateTaskForm,
} from '../../src/utils/validation';

describe('Validation Utils', () => {
  describe('validateTaskTitle', () => {
    it('should return error for empty title', () => {
      expect(validateTaskTitle('')).toBe('Tytuł zadania nie może być pusty');
      expect(validateTaskTitle('   ')).toBe('Tytuł zadania nie może być pusty');
    });

    it('should return error for title too short', () => {
      expect(validateTaskTitle('ab')).toBe(
        'Tytuł zadania musi mieć co najmniej 3 znaki',
      );
    });

    it('should return error for title too long', () => {
      const longTitle = 'a'.repeat(101);
      expect(validateTaskTitle(longTitle)).toBe(
        'Tytuł zadania nie może mieć więcej niż 100 znaków',
      );
    });

    it('should return null for valid title', () => {
      expect(validateTaskTitle('Valid title')).toBeNull();
      expect(validateTaskTitle('abc')).toBeNull();
      expect(validateTaskTitle('a'.repeat(100))).toBeNull();
    });
  });

  describe('validateTaskDescription', () => {
    it('should return null for empty description', () => {
      expect(validateTaskDescription('')).toBeNull();
    });

    it('should return error for description too long', () => {
      const longDescription = 'a'.repeat(501);
      expect(validateTaskDescription(longDescription)).toBe(
        'Opis zadania nie może mieć więcej niż 500 znaków',
      );
    });

    it('should return null for valid description', () => {
      expect(validateTaskDescription('Valid description')).toBeNull();
      expect(validateTaskDescription('a'.repeat(500))).toBeNull();
    });
  });

  describe('validateTaskForm', () => {
    it('should validate both title and description', () => {
      const result = validateTaskForm('', 'a'.repeat(501));
      expect(result.title).toBe('Tytuł zadania nie może być pusty');
      expect(result.description).toBe(
        'Opis zadania nie może mieć więcej niż 500 znaków',
      );
      expect(result.isValid).toBe(false);
    });

    it('should return valid result for correct data', () => {
      const result = validateTaskForm('Valid title', 'Valid description');
      expect(result.title).toBeNull();
      expect(result.description).toBeNull();
      expect(result.isValid).toBe(true);
    });
  });
});
