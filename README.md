# Todo App React Native

Prosta aplikacja mobilna To-Do List stworzona w React Native z TypeScript, spełniająca wszystkie wymagania projektowe.

## 📱 Funkcjonalności

- ✅ **Zarządzanie zadaniami**: Dodawanie, edytowanie, usuwanie i oznaczanie jako ukończone
- 📱 **Responsywny UI**: Automatyczne dostosowanie do orientacji ekranu (pionowa/pozioma)
- 📷 **Integracja z kamerą**: Możliwość dodawania zdjęć do zadań
- 💾 **Tryb offline**: Lokalne przechowywanie danych z AsyncStorage
- 🔄 **Zarządzanie stanem**: Redux Toolkit do globalnego stanu aplikacji
- 🧪 **Testy jednostkowe**: Kompletne pokrycie testami z Jest i React Native Testing Library
- 📐 **Walidacja danych**: Sprawdzanie poprawności wprowadzanych danych z sanityzacją
- 🎨 **Nowoczesny UI**: Czytelny i intuicyjny interfejs użytkownika
- 🔒 **Bezpieczeństwo**: Sanityzacja danych, bezpieczne przechowywanie
- 🔔 **Powiadomienia**: System lokalnych powiadomień (gotowy do rozszerzenia)
- 📚 **Dokumentacja**: Kompletna dokumentacja kodu z JSDoc

## 🏗️ Architektura

### Technologie użyte:
- **React Native** (0.72.6) - Framework do aplikacji mobilnych
- **TypeScript** - Statyczne typowanie z strict mode
- **Expo** (49.0.15) - Platforma rozwoju React Native
- **Redux Toolkit** - Zarządzanie stanem aplikacji
- **React Navigation** - Nawigacja między ekranami
- **AsyncStorage** - Lokalne przechowywanie danych
- **Expo Camera** - Dostęp do kamery urządzenia
- **Expo SecureStore** - Bezpieczne przechowywanie wrażliwych danych
- **Expo Notifications** - System powiadomień
- **Jest & React Native Testing Library** - Testy jednostkowe

### Struktura projektu:
```
src/
├── components/          # Komponenty wielokrotnego użytku
│   ├── ErrorBoundary.tsx
│   ├── LoadingSpinner.tsx
│   ├── TaskForm.tsx
│   └── TaskItem.tsx
├── hooks/              # Custom hooki
│   ├── redux.ts
│   └── useDimensions.ts
├── navigation/         # Konfiguracja nawigacji
│   └── AppNavigator.tsx
├── screens/           # Ekrany aplikacji
│   ├── AddEditTaskScreen.tsx
│   ├── CameraScreen.tsx
│   └── TaskListScreen.tsx
├── store/            # Redux store i slice'y
│   ├── index.ts
│   └── taskSlice.ts
├── types/           # Definicje typów TypeScript
│   └── index.ts
└── utils/          # Funkcje pomocnicze
    ├── notifications.ts
    ├── secureStorage.ts
    └── validation.ts
```

## 🚀 Instalacja i uruchomienie

### Wymagania:
- Node.js (wersja 16 lub wyższa)
- npm lub yarn
- Expo CLI lub EAS CLI (`npm install -g @expo/eas-cli`)
- Dla Androida: Android Studio z SDK
- Dla iOS: Xcode (tylko na macOS)

### Kroki instalacji:

1. **Klonowanie repozytorium:**
```bash
git clone <repository-url>
cd todo-app-react-native
```

2. **Instalacja zależności:**
```bash
npm install --legacy-peer-deps
# lub
yarn install
```

3. **Uruchomienie aplikacji:**

**Tryb deweloperski:**
```bash
npm start
# lub
yarn start
```

**Na Androidzie:**
```bash
npm run android
# lub
yarn android
```

**Na iOS:**
```bash
npm run ios
# lub
yarn ios
```

4. **Uruchomienie testów:**
```bash
npm test
# lub
yarn test

# Testy z pokryciem kodu:
npm run test:coverage
# lub
yarn test:coverage

# Testy w trybie watch:
npm run test:watch
# lub
yarn test:watch
```

5. **Linting i formatowanie:**
```bash
# Sprawdzenie kodu:
npm run lint
# lub
yarn lint

# Automatyczne naprawienie:
npm run lint:fix
# lub
yarn lint:fix

# Formatowanie kodu:
npm run format
# lub
yarn format

# Sprawdzenie TypeScript:
npm run type-check
# lub
yarn type-check
```

## 📦 Budowanie APK/IPA

### EAS Build (Zalecane)

```bash
# Zaloguj się do Expo (jeśli nie jesteś zalogowany):
eas login

# Zbuduj APK dla Android:
npm run build:android:apk
# lub
eas build --platform android --profile preview

# Zbuduj dla iOS:
npm run build:ios
# lub
eas build --platform ios --profile preview

# Zbuduj dla wszystkich platform:
npm run build:all
# lub
eas build --platform all
```

### Klasyczne Expo Build

```bash
# APK dla Android:
expo build:android -t apk

# IPA dla iOS:
expo build:ios
```

Szczegółowe instrukcje budowania znajdziesz w [DEPLOYMENT.md](./DEPLOYMENT.md)

## 🧪 Testowanie

Aplikacja zawiera kompleksowe testy jednostkowe:

- **Testy komponentów**: TaskItem, TaskForm, ErrorBoundary
- **Testy store**: Redux slice z akcjami i reducerami
- **Testy utils**: Funkcje walidacji i sanityzacji danych
- **Testy hooków**: Custom hooki React

### Uruchomienie testów:
```bash
# Wszystkie testy:
npm test

# Testy z pokryciem kodu:
npm run test:coverage

# Testy w trybie watch:
npm run test:watch

# Testy konkretnego pliku:
npm test -- TaskItem.test.tsx
```

## 📱 Funkcjonalności aplikacji

### 1. Lista zadań (TaskListScreen)
- Wyświetlanie wszystkich zadań w FlatList
- Responsywny layout (1 kolumna w pionie, 2 kolumny w poziomie)
- Pull-to-refresh do odświeżania
- Floating Action Button do dodawania nowych zadań
- Oznaczanie zadań jako ukończone
- Edycja i usuwanie zadań

### 2. Dodawanie/Edycja zadań (AddEditTaskScreen)
- Formularz z walidacją danych i sanityzacją
- Pole tytułu (wymagane, 3-100 znaków)
- Pole opisu (opcjonalne, max 500 znaków)
- Możliwość dodania zdjęcia z kamery
- Podgląd zdjęcia przed zapisaniem

### 3. Kamera (CameraScreen)
- Dostęp do kamery urządzenia
- Przełączanie między kamerą przednią i tylną
- Podgląd zrobionego zdjęcia
- Możliwość ponownego zrobienia zdjęcia

### 4. Tryb offline
- Wszystkie dane przechowywane lokalnie w AsyncStorage
- Aplikacja działa bez połączenia internetowego
- Automatyczne zapisywanie zmian

### 5. System powiadomień
- Lokalne powiadomienia o przypomnieniach
- Powiadomienia o ukończeniu zadań
- Konfigurowalny system alertów

## 🔒 Bezpieczeństwo

### Zaimplementowane mechanizmy:

1. **Sanityzacja danych wejściowych**
   - Usuwanie potencjalnie niebezpiecznego kodu HTML/JavaScript
   - Walidacja długości i dozwolonych znaków

2. **Bezpieczne przechowywanie**
   - AsyncStorage dla podstawowych danych
   - Expo SecureStore dla wrażliwych informacji (gotowe do rozszerzenia)

3. **Walidacja typów**
   - TypeScript strict mode
   - Runtime walidacja danych
   - Sprawdzanie granic danych wejściowych

4. **Obsługa błędów**
   - Error Boundaries na poziomie aplikacji
   - Graceful error handling w async operacjach
   - User-friendly error messages

## 🛠️ Konfiguracja deweloperska

### ESLint
Konfiguracja zawiera reguły dla:
- React/React Native best practices
- TypeScript strict rules
- Prettier integration
- Security best practices

### Prettier
Automatyczne formatowanie kodu z konfiguracją:
- Single quotes
- 2 spaces indentation
- Trailing commas
- Consistent line endings

### TypeScript
Strict mode enabled z:
- Proper type checking
- Interface definitions
- No implicit any
- Strict null checks

## 📚 Dokumentacja

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Szczegółowy opis architektury aplikacji
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Instrukcje budowania i deployment
- **JSDoc** - Dokumentacja kodu w plikach źródłowych

## 🔧 Troubleshooting

### Problemy z instalacją:
1. Wyczyść cache: `npm start -- --reset-cache`
2. Usuń node_modules: `rm -rf node_modules && npm install --legacy-peer-deps`
3. Sprawdź wersję Node.js: `node --version` (wymagana 16+)

### Problemy z kamerą:
1. Sprawdź uprawnienia w app.json
2. Testuj na prawdziwym urządzeniu (nie symulatorze)
3. Sprawdź ustawienia uprawnień systemu

### Problemy z testami:
1. Sprawdź konfigurację Jest w jest.config.js
2. Upewnij się, że wszystkie mocki są prawidłowe
3. Uruchom testy z flagą --verbose dla więcej informacji

### Problemy z budowaniem:
1. Sprawdź konfigurację EAS w eas.json
2. Upewnij się, że wszystkie certyfikaty są aktualne
3. Zobacz szczegółowe instrukcje w [DEPLOYMENT.md](./DEPLOYMENT.md)

## 🎯 Zgodność z wymaganiami

Aplikacja spełnia wszystkie 15 wymagań projektowych:

1. ✅ **Architektura** - Redux Toolkit
2. ✅ **Responsywność** - Flexbox + Dimensions API
3. ✅ **Jakość kodu** - ESLint + Prettier + TypeScript
4. ✅ **Testy** - Jest + React Native Testing Library
5. ✅ **Dokumentacja** - README + JSDoc + Architecture docs
6. ✅ **Funkcje natywne** - Camera + AsyncStorage + SecureStore + Notifications
7. ✅ **Async operacje** - Redux Thunk + async/await
8. ✅ **Nawigacja** - React Navigation z parametrami
9. ✅ **Wydajność** - FlatList + memoization + optymalizacje
10. ✅ **UI/UX** - Spójny design system
11. ✅ **Stan aplikacji** - Redux Toolkit z TypeScript
12. ✅ **Obsługa błędów** - Error Boundaries + try/catch
13. ✅ **Tryb offline** - AsyncStorage + local state
14. ✅ **Bezpieczeństwo** - Sanityzacja + SecureStore + walidacja
15. ✅ **Deployment** - EAS Build + dokumentacja

## 📄 Licencja

MIT License - szczegóły w pliku LICENSE

## 🤝 Wkład w projekt

1. Fork projektu
2. Utwórz branch dla nowej funkcjonalności (`git checkout -b feature/AmazingFeature`)
3. Commit zmian (`git commit -m 'Add some AmazingFeature'`)
4. Push do brancha (`git push origin feature/AmazingFeature`)
5. Otwórz Pull Request

## 📞 Wsparcie

W przypadku problemów:
1. Sprawdź sekcję Troubleshooting
2. Przejrzyj dokumentację w folderze docs/
3. Sprawdź issues na GitHubie
4. Utwórz nowy issue z opisem problemu

---

**Autor**: Aplikacja stworzona jako projekt edukacyjny spełniający wymagania React Native  
**Wersja**: 1.0.0  
**Data**: 2024

**Architektura**: Redux Toolkit + TypeScript + Expo  
**Testowanie**: Jest + React Native Testing Library  
**Deployment**: EAS Build + dokumentacja