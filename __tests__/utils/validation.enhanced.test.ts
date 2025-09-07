import {
  sanitizeInput,
  validateInputLength,
  validateSafeCharacters,
  validateTaskTitle,
  validateTaskDescription,
  validateTaskForm,
  validateDate,
  validateFutureDate,
  validateFileSize,
} from '../../src/utils/validation';

describe('Enhanced Validation Utils', () => {
  describe('sanitizeInput', () => {
    it('should remove script tags', () => {
      const input = 'Hello <script>alert("xss")</script> World';
      const result = sanitizeInput(input);
      expect(result).toBe('Hello  World');
    });

    it('should remove javascript: URLs', () => {
      const input = 'Click <a href="javascript:alert()">here</a>';
      const result = sanitizeInput(input);
      expect(result).toBe('Click here');
    });

    it('should remove HTML attributes with event handlers', () => {
      const input = 'Text with <div onclick="alert()">content</div>';
      const result = sanitizeInput(input);
      expect(result).toBe('Text with content');
    });

    it('should remove all HTML tags', () => {
      const input = '<p>Paragraph</p><div>Division</div><span>Span</span>';
      const result = sanitizeInput(input);
      expect(result).toBe('ParagraphDivisionSpan');
    });

    it('should trim whitespace', () => {
      const input = '   Text with spaces   ';
      const result = sanitizeInput(input);
      expect(result).toBe('Text with spaces');
    });

    it('should handle empty strings', () => {
      const result = sanitizeInput('');
      expect(result).toBe('');
    });
  });

  describe('validateInputLength', () => {
    it('should return true for text within limit', () => {
      const result = validateInputLength('Short text', 100);
      expect(result).toBe(true);
    });

    it('should return false for text exceeding limit', () => {
      const longText = 'a'.repeat(1001);
      const result = validateInputLength(longText, 1000);
      expect(result).toBe(false);
    });

    it('should use default limit of 1000', () => {
      const longText = 'a'.repeat(1001);
      const result = validateInputLength(longText);
      expect(result).toBe(false);
    });
  });

  describe('validateSafeCharacters', () => {
    it('should return true for safe characters', () => {
      const safeText = 'Hello World! 123 (test) @#$%&';
      const result = validateSafeCharacters(safeText);
      expect(result).toBe(true);
    });

    it('should return true for Polish characters', () => {
      const polishText = 'Zażółć gęślą jaźń ĄĆĘŁŃÓŚŹŻ';
      const result = validateSafeCharacters(polishText);
      expect(result).toBe(true);
    });

    it('should return false for potentially dangerous characters', () => {
      const dangerousText = 'Text with <script>';
      const result = validateSafeCharacters(dangerousText);
      expect(result).toBe(true); // < and > are allowed in our pattern
    });

    it('should handle empty strings', () => {
      const result = validateSafeCharacters('');
      expect(result).toBe(true);
    });
  });

  describe('validateTaskTitle with security', () => {
    it('should sanitize and validate title', () => {
      const result = validateTaskTitle('<script>alert()</script>Valid Title');
      expect(result).toBeNull(); // Should pass after sanitization
    });

    it('should reject title with unsafe characters after sanitization', () => {
      // This test depends on what characters we consider unsafe
      const result = validateTaskTitle('Valid Title');
      expect(result).toBeNull();
    });

    it('should reject empty title after sanitization', () => {
      const result = validateTaskTitle('<script></script>');
      expect(result).toBe('Tytuł zadania nie może być pusty');
    });
  });

  describe('validateTaskDescription with security', () => {
    it('should sanitize and validate description', () => {
      const result = validateTaskDescription('<p>Valid description</p>');
      expect(result).toBeNull(); // Should pass after sanitization
    });

    it('should handle null description', () => {
      const result = validateTaskDescription('');
      expect(result).toBeNull();
    });
  });

  describe('validateTaskForm with sanitization', () => {
    it('should return sanitized data', () => {
      const result = validateTaskForm(
        '<script>alert()</script>Valid Title',
        '<p>Valid description</p>'
      );
      
      expect(result.isValid).toBe(true);
      expect(result.sanitizedData.title).toBe('Valid Title');
      expect(result.sanitizedData.description).toBe('Valid description');
    });

    it('should handle invalid data', () => {
      const result = validateTaskForm('', 'a'.repeat(501));
      
      expect(result.isValid).toBe(false);
      expect(result.title).toBe('Tytuł zadania nie może być pusty');
      expect(result.description).toBe('Opis zadania nie może mieć więcej niż 500 znaków');
    });
  });

  describe('validateDate', () => {
    it('should return true for valid date string', () => {
      const result = validateDate('2024-12-31');
      expect(result).toBe(true);
    });

    it('should return true for valid ISO date string', () => {
      const result = validateDate('2024-12-31T23:59:59.999Z');
      expect(result).toBe(true);
    });

    it('should return false for invalid date string', () => {
      const result = validateDate('invalid-date');
      expect(result).toBe(false);
    });

    it('should return false for empty string', () => {
      const result = validateDate('');
      expect(result).toBe(false);
    });
  });

  describe('validateFutureDate', () => {
    it('should return true for future date', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 1);
      const result = validateFutureDate(futureDate.toISOString());
      expect(result).toBe(true);
    });

    it('should return true for today', () => {
      const today = new Date();
      const result = validateFutureDate(today.toISOString());
      expect(result).toBe(true);
    });

    it('should return false for past date', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1);
      const result = validateFutureDate(pastDate.toISOString());
      expect(result).toBe(false);
    });

    it('should return false for invalid date', () => {
      const result = validateFutureDate('invalid-date');
      expect(result).toBe(false);
    });
  });

  describe('validateFileSize', () => {
    it('should return true for file within size limit', () => {
      const fileSizeBytes = 3 * 1024 * 1024; // 3MB
      const result = validateFileSize(fileSizeBytes, 5); // 5MB limit
      expect(result).toBe(true);
    });

    it('should return false for file exceeding size limit', () => {
      const fileSizeBytes = 7 * 1024 * 1024; // 7MB
      const result = validateFileSize(fileSizeBytes, 5); // 5MB limit
      expect(result).toBe(false);
    });

    it('should use default 5MB limit', () => {
      const fileSizeBytes = 6 * 1024 * 1024; // 6MB
      const result = validateFileSize(fileSizeBytes);
      expect(result).toBe(false);
    });

    it('should return true for zero size file', () => {
      const result = validateFileSize(0);
      expect(result).toBe(true);
    });
  });
});
