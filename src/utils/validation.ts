// Funkcje walidacji danych z uwzględnieniem bezpieczeństwa

/**
 * Sanityzuje dane wejściowe usuwając potencjalnie niebezpieczny kod
 * @param input - Tekst do sanityzacji
 * @returns Oczyszczony tekst
 */
export const sanitizeInput = (input: string): string => {
  return input
    // Usuń potencjalnie niebezpieczne tagi script
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    // Usuń javascript: URLs
    .replace(/javascript:/gi, '')
    // Usuń potencjalnie niebezpieczne atrybuty HTML
    .replace(/on\w+\s*=\s*["'][^"']*["']/gi, '')
    // Usuń HTML tagi
    .replace(/<[^>]*>/g, '')
    // Usuń nadmiarowe białe znaki
    .trim();
};

/**
 * Waliduje długość tekstu dla bezpieczeństwa
 * @param input - Tekst do sprawdzenia
 * @param maxLength - Maksymalna długość (domyślnie 1000)
 * @returns true jeśli długość jest akceptowalna
 */
export const validateInputLength = (input: string, maxLength = 1000): boolean => {
  return input.length <= maxLength;
};

/**
 * Sprawdza czy tekst zawiera tylko dozwolone znaki
 * @param input - Tekst do sprawdzenia
 * @returns true jeśli tekst zawiera tylko bezpieczne znaki
 */
export const validateSafeCharacters = (input: string): boolean => {
  // Dozwolone znaki: litery, cyfry, spacje, podstawowa interpunkcja
  const safePattern = /^[a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ0-9\s.,!?;:()\-_'"@#$%&+=\[\]{}|\\/<>]*$/;
  return safePattern.test(input);
};

export const validateTaskTitle = (title: string): string | null => {
  // Sanityzuj input
  const sanitizedTitle = sanitizeInput(title);
  
  if (!sanitizedTitle || sanitizedTitle.trim().length === 0) {
    return 'Tytuł zadania nie może być pusty';
  }
  
  if (sanitizedTitle.trim().length < 3) {
    return 'Tytuł zadania musi mieć co najmniej 3 znaki';
  }
  
  if (sanitizedTitle.length > 100) {
    return 'Tytuł zadania nie może mieć więcej niż 100 znaków';
  }

  if (!validateSafeCharacters(sanitizedTitle)) {
    return 'Tytuł zadania zawiera niedozwolone znaki';
  }
  
  return null;
};

export const validateTaskDescription = (description: string): string | null => {
  if (!description) {
    return null; // Opis jest opcjonalny
  }

  // Sanityzuj input
  const sanitizedDescription = sanitizeInput(description);
  
  if (sanitizedDescription.length > 500) {
    return 'Opis zadania nie może mieć więcej niż 500 znaków';
  }

  if (!validateSafeCharacters(sanitizedDescription)) {
    return 'Opis zadania zawiera niedozwolone znaki';
  }
  
  return null;
};

export const validateTaskForm = (title: string, description: string) => {
  const titleError = validateTaskTitle(title);
  const descriptionError = validateTaskDescription(description);
  
  return {
    title: titleError,
    description: descriptionError,
    isValid: !titleError && !descriptionError,
    sanitizedData: {
      title: sanitizeInput(title),
      description: sanitizeInput(description || ''),
    },
  };
};

/**
 * Waliduje format daty
 * @param dateString - Data w formacie string
 * @returns true jeśli data jest poprawna
 */
export const validateDate = (dateString: string): boolean => {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime());
};

/**
 * Waliduje czy data nie jest z przeszłości (dla terminów zadań)
 * @param dateString - Data w formacie string
 * @returns true jeśli data jest z przyszłości lub dzisiaj
 */
export const validateFutureDate = (dateString: string): boolean => {
  if (!validateDate(dateString)) {
    return false;
  }
  
  const inputDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Ustaw na początek dnia
  
  return inputDate >= today;
};

/**
 * Waliduje rozmiar pliku (dla zdjęć)
 * @param fileSizeBytes - Rozmiar pliku w bajtach
 * @param maxSizeMB - Maksymalny rozmiar w MB (domyślnie 5MB)
 * @returns true jeśli rozmiar jest akceptowalny
 */
export const validateFileSize = (fileSizeBytes: number, maxSizeMB = 5): boolean => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return fileSizeBytes <= maxSizeBytes;
};