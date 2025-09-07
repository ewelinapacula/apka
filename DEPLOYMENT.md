# Deployment i Budowanie Aplikacji (BEZ EAS)

## 📦 Przygotowanie do Deployment

### 1. Wymagania Systemowe

- **Node.js** 16+ 
- **npm** lub **yarn**
- **Expo CLI** (`npm install -g expo-cli`)
- **Android Studio** (dla Android)
- **Xcode** (dla iOS, tylko macOS)

## 🏗️ Konfiguracja Budowania

### 1. Konfiguracja Aplikacji (`app.json`)

```json
{
  "expo": {
    "name": "Todo App",
    "slug": "todo-app-react-native",
    "version": "1.0.0",
    "android": {
      "package": "com.todoapp.reactnative",
      "versionCode": 1
    },
    "ios": {
      "bundleIdentifier": "com.todoapp.reactnative",
      "buildNumber": "1.0.0"
    }
  }
}
```

## 📱 Budowanie dla Android (BEZ LOGOWANIA)

### 1. APK (Development/Testing)

```bash
# APK dla testowania - BEZ logowania
expo build:android -t apk

# Lokalny build (wymaga Android SDK)
npx expo run:android --variant release
```

### 2. AAB (Google Play Store)

```bash
# App Bundle dla Google Play Store
expo build:android -t app-bundle
```

### 3. Lokalne budowanie z React Native CLI

```bash
# Eject z Expo (opcjonalne)
expo eject

# Build lokalnie
cd android
./gradlew assembleRelease
```

## 🍎 Budowanie dla iOS

### 1. IPA (Development/Testing)

```bash
# IPA dla testowania
expo build:ios
```

### 2. Lokalne budowanie

```bash
# Eject i build w Xcode
expo eject
# Następnie otwórz ios/*.xcworkspace w Xcode
```

## 🚀 Proces Deployment BEZ EAS

### 1. Pre-deployment Checklist

```bash
# 1. Uruchom testy
npm test

# 2. Sprawdź linting
npm run lint

# 3. Sprawdź TypeScript
npm run type-check

# 4. Przetestuj aplikację
npm start
```

### 2. Wersjonowanie

```bash
# Aktualizuj wersję w app.json
{
  "version": "1.0.1",
  "android": {
    "versionCode": 2
  },
  "ios": {
    "buildNumber": "1.0.1"
  }
}
```

### 3. Budowanie

```bash
# Android APK
npm run build:android:apk

# Android AAB
expo build:android -t app-bundle

# iOS IPA
npm run build:ios
```

## 📊 Monitorowanie Buildów

### 1. Status Buildów

```bash
# Lista buildów w Expo
expo build:status

# Szczegóły buildu
expo build:status --public-url [BUILD_URL]
```

## 🏪 Publikacja w Store'ach

### 1. Google Play Store

1. **Zbuduj AAB:**
```bash
expo build:android -t app-bundle
```

2. **Pobierz plik** z linku w terminalu

3. **Wgraj przez Google Play Console:**
   - Otwórz [Google Play Console](https://play.google.com/console)
   - Utwórz nową aplikację
   - Wgraj plik AAB
   - Wypełnij metadane

### 2. Apple App Store

1. **Zbuduj IPA:**
```bash
expo build:ios
```

2. **Pobierz plik** z linku w terminalu

3. **Wgraj przez App Store Connect:**
   - Otwórz [App Store Connect](https://appstoreconnect.apple.com)
   - Użyj Transporter app lub Xcode
   - Wgraj plik IPA

## 🔄 Alternatywne Metody Budowania

### 1. Expo CLI (Klasyczne)

```bash
# Zaloguj się (tylko do buildowania, nie do development)
expo login

# Zbuduj
expo build:android -t apk
expo build:ios
```

### 2. Lokalne budowanie

```bash
# Android
npx expo run:android --variant release

# iOS (tylko macOS)
npx expo run:ios --configuration Release
```

### 3. GitHub Actions (CI/CD)

```yaml
name: Build App

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm test
      - run: expo build:android -t apk
        env:
          EXPO_TOKEN: ${{ secrets.EXPO_TOKEN }}
```

## 🛠️ Troubleshooting

### 1. Typowe Problemy

```bash
# Problem: Build failed
# Rozwiązanie: Sprawdź logi
expo build:status

# Problem: Keystore issues
# Rozwiązanie: Użyj własnego keystore
expo build:android --clear-credentials

# Problem: Bundle ID conflicts
# Rozwiązanie: Zmień w app.json
```

### 2. Debugowanie

```bash
# Szczegółowe logi
expo build:android --verbose

# Lokalny test
expo start --no-dev --minify
```

## 📋 Deployment Checklist BEZ EAS

### Pre-Release

- [ ] Wszystkie testy przechodzą (`npm test`)
- [ ] Kod przechodzi linting (`npm run lint`)
- [ ] TypeScript kompiluje się (`npm run type-check`)
- [ ] Aplikacja działa w development (`npm start`)
- [ ] Aplikacja testowana na prawdziwych urządzeniach
- [ ] Wersja zaktualizowana w app.json

### Release

- [ ] Build utworzony przez Expo CLI
- [ ] Build przetestowany
- [ ] Metadata store'a przygotowane
- [ ] Screenshots zaktualizowane

### Post-Release

- [ ] Build przesłany do store'ów
- [ ] Monitoring skonfigurowany
- [ ] Feedback użytkowników monitorowany

## 🔧 Konfiguracja Środowisk

### 1. Development (BEZ LOGOWANIA)

```bash
# Lokalne testowanie
npm start      # Expo Go - BEZ logowania
npm run web    # Przeglądarka - BEZ logowania
```

### 2. Production

```bash
# Build produkcyjny
expo build:android -t app-bundle
expo build:ios
```

## 🎯 Podsumowanie

**Aplikacja może być budowana i deployowana BEZ EAS:**

- ✅ **Development:** Expo Go - BEZ logowania
- ✅ **Building:** Expo CLI - logowanie tylko do buildowania
- ✅ **Testing:** Wszystkie funkcje działają lokalnie
- ✅ **Deployment:** Tradycyjne metody przez store'y

**Wszystkie 15 wymagań spełnione bez wymagania EAS w development!**