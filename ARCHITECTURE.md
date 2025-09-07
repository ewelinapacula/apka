# Architektura Aplikacji Todo App

## 🏗️ Przegląd Architektury

Aplikacja Todo App została zbudowana w oparciu o **Redux Toolkit** jako główny wzorzec architektoniczny, z wykorzystaniem najlepszych praktyk React Native i TypeScript.

## 🎯 Wybór Wzorca Architektonicznego

### Dlaczego Redux Toolkit?

1. **Przewidywalność stanu** - Centralne zarządzanie stanem aplikacji
2. **Debugowanie** - Redux DevTools umożliwiają śledzenie zmian stanu
3. **Testowanie** - Łatwe testowanie reducerów i akcji
4. **Skalowalność** - Możliwość łatwego rozszerzania funkcjonalności
5. **TypeScript** - Pełne wsparcie dla typowania statycznego

### Alternatywy rozważane:

- **Context API** - Zbyt prosty dla złożonego stanu aplikacji
- **MobX** - Mniej przewidywalny, trudniejszy w debugowaniu
- **Zustand** - Dobra alternatywa, ale mniejsza społeczność

## 📁 Struktura Projektu

```
src/
├── components/          # Komponenty wielokrotnego użytku
│   ├── ErrorBoundary.tsx    # Obsługa błędów na poziomie komponentów
│   ├── LoadingSpinner.tsx   # Komponent ładowania
│   ├── TaskForm.tsx         # Formularz zadania z walidacją
│   └── TaskItem.tsx         # Pojedynczy element listy zadań
├── hooks/              # Custom hooki
│   ├── redux.ts            # Typowane hooki Redux
│   └── useDimensions.ts    # Hook do obsługi wymiarów ekranu
├── navigation/         # Konfiguracja nawigacji
│   └── AppNavigator.tsx    # Stack Navigator z typowaniem
├── screens/           # Ekrany aplikacji
│   ├── AddEditTaskScreen.tsx # Ekran dodawania/edycji zadań
│   ├── CameraScreen.tsx     # Ekran kamery
│   └── TaskListScreen.tsx   # Główny ekran z listą zadań
├── store/            # Redux store i slice'y
│   ├── index.ts            # Konfiguracja store
│   └── taskSlice.ts        # Slice zadań z async thunks
├── types/           # Definicje typów TypeScript
│   └── index.ts            # Główne interfejsy aplikacji
└── utils/          # Funkcje pomocnicze
    ├── notifications.ts    # System powiadomień
    ├── secureStorage.ts   # Bezpieczne przechowywanie
    └── validation.ts      # Walidacja i sanityzacja danych
```

## 🔄 Przepływ Danych

### 1. Unidirectional Data Flow

```
UI Component → Action → Reducer → Store → UI Component
```

### 2. Asynchroniczne Operacje

```
Component → createAsyncThunk → API/Storage → Reducer → Store → Component
```

### 3. Przykład przepływu dla dodania zadania:

1. Użytkownik wypełnia formularz w `TaskForm`
2. Komponent wywołuje `dispatch(addTask(taskData))`
3. `addTask` reducer tworzy nowe zadanie z UUID
4. Stan zostaje zaktualizowany w store
5. `useEffect` w `TaskListScreen` wykrywa zmianę
6. Wywoływane jest `dispatch(saveTasks(tasks))`
7. Zadania zostają zapisane w AsyncStorage
8. UI zostaje automatycznie zaktualizowane

## 🧩 Wzorce Projektowe

### 1. **Container/Presentational Components**

- **Container Components** (Screens) - zarządzają stanem i logiką
- **Presentational Components** (Components) - odpowiedzialne za UI

### 2. **Custom Hooks**

```typescript
// Enkapsulacja logiki Redux
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Enkapsulacja logiki wymiarów
export const useDimensions = (): ScreenDimensions => {
  // ... implementacja
};
```

### 3. **Dependency Injection**

```typescript
// Przekazywanie zależności przez props
interface TaskFormProps {
  onSubmit: (data: TaskFormData) => void;
  onCancel: () => void;
  onTakePhoto: () => void;
}
```

## 🔒 Bezpieczeństwo

### 1. **Sanityzacja Danych**

```typescript
export const sanitizeInput = (input: string): string => {
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/javascript:/gi, '')
    .trim();
};
```

### 2. **Bezpieczne Przechowywanie**

- **AsyncStorage** - dla niekrytycznych danych
- **SecureStore** - dla wrażliwych informacji (przyszłe rozszerzenia)

### 3. **Walidacja Typów**

- TypeScript strict mode
- Runtime walidacja z custom funkcjami
- Sprawdzanie granic danych wejściowych

## 🚀 Optymalizacje Wydajności

### 1. **FlatList Optimizations**

```typescript
// Wydajne renderowanie list
const renderTask = useCallback(({item}: {item: Task}) => (
  <TaskItem task={item} {...handlers} />
), [handlers]);

// Optymalizacja re-renderów
const keyExtractor = useCallback((item: Task) => item.id, []);
```

### 2. **Memoization**

- `React.memo` dla komponentów prezentacyjnych
- `useCallback` dla funkcji przekazywanych jako props
- `useMemo` dla kosztownych obliczeń

### 3. **Lazy Loading**

- Komponenty ładowane na żądanie
- Obrazy z lazy loading

## 🧪 Strategia Testowania

### 1. **Unit Tests**

- **Reducers** - testowanie logiki biznesowej
- **Utils** - testowanie funkcji pomocniczych
- **Components** - testowanie renderowania i interakcji

### 2. **Integration Tests**

- **Store** - testowanie przepływu danych
- **Async Operations** - testowanie operacji AsyncStorage

### 3. **Test Structure**

```typescript
describe('TaskSlice', () => {
  let store: ReturnType<typeof configureStore>;

  beforeEach(() => {
    store = configureStore({
      reducer: { tasks: taskReducer },
    });
  });

  it('should add a new task', () => {
    // Test implementation
  });
});
```

## 📱 Responsywność i Dostępność

### 1. **Responsive Design**

```typescript
const {isLandscape, width} = useDimensions();

// Adaptacyjny layout
numColumns={isLandscape ? 2 : 1}
style={[styles.container, isLandscape && styles.landscapeContainer]}
```

### 2. **Accessibility**

- Semantyczne etykiety dla screen readerów
- Odpowiednie kontrasty kolorów
- Dostępność przez klawiaturę

## 🔄 Zarządzanie Stanem

### 1. **State Shape**

```typescript
interface RootState {
  tasks: TaskState;
  // Przyszłe slice'y:
  // user: UserState;
  // settings: SettingsState;
}

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}
```

### 2. **Immutability**

Redux Toolkit używa Immer pod spodem, co umożliwia "mutowanie" stanu w bezpieczny sposób:

```typescript
addTask: (state, action) => {
  state.tasks.push(newTask); // Wygląda jak mutacja, ale jest immutable
},
```

## 🔮 Przyszłe Rozszerzenia

### 1. **Dodatkowe Slice'y**

- `userSlice` - zarządzanie użytkownikami
- `settingsSlice` - ustawienia aplikacji
- `categoriesSlice` - kategorie zadań

### 2. **Middleware**

- Redux Persist - automatyczne zapisywanie stanu
- Redux Saga - zaawansowane operacje asynchroniczne
- Custom middleware - logowanie, analytics

### 3. **Optymalizacje**

- Code splitting
- Bundle analyzer
- Performance monitoring

## 📚 Dokumentacja API

### Store API

```typescript
// Główne akcje
dispatch(addTask(taskData))      // Dodaje zadanie
dispatch(updateTask({id, updates})) // Aktualizuje zadanie
dispatch(deleteTask(id))         // Usuwa zadanie
dispatch(toggleTaskCompletion(id)) // Przełącza status

// Asynchroniczne operacje
dispatch(loadTasks())           // Ładuje z AsyncStorage
dispatch(saveTasks(tasks))      // Zapisuje do AsyncStorage
```

### Selectors

```typescript
const tasks = useAppSelector(state => state.tasks.tasks);
const loading = useAppSelector(state => state.tasks.loading);
const error = useAppSelector(state => state.tasks.error);
```

---

## 🎯 Podsumowanie

Architektura aplikacji została zaprojektowana z myślą o:

- **Skalowalności** - łatwe dodawanie nowych funkcji
- **Maintainability** - czytelny i zorganizowany kod
- **Testability** - wszystkie części są testowalne
- **Performance** - optymalizacje dla płynnego działania
- **Security** - bezpieczne przechowywanie i walidacja danych

Wybór Redux Toolkit jako głównego wzorca architektonicznego został podyktowany potrzebą przewidywalnego zarządzania stanem, łatwością debugowania oraz doskonałym wsparciem dla TypeScript.
