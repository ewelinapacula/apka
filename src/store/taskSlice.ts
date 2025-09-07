import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import uuid from 'react-native-uuid';
import {Task, TaskState} from '../types';

const STORAGE_KEY = '@todo_tasks';

/**
 * Asynchroniczna akcja do ładowania zadań z AsyncStorage
 * @returns Promise z tablicą zadań lub pustą tablicą
 */
export const loadTasks = createAsyncThunk(
  'tasks/loadTasks',
  async (_, {rejectWithValue}) => {
    try {
      const storedTasks = await AsyncStorage.getItem(STORAGE_KEY);
      return storedTasks ? JSON.parse(storedTasks) : [];
    } catch (error) {
      console.error('Błąd podczas ładowania zadań:', error);
      return rejectWithValue('Nie udało się załadować zadań');
    }
  },
);

/**
 * Asynchroniczna akcja do zapisywania zadań w AsyncStorage
 * @param tasks - Tablica zadań do zapisania
 * @returns Promise z zapisanymi zadaniami
 */
export const saveTasks = createAsyncThunk(
  'tasks/saveTasks',
  async (tasks: Task[], {rejectWithValue}) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      return tasks;
    } catch (error) {
      console.error('Błąd podczas zapisywania zadań:', error);
      return rejectWithValue('Nie udało się zapisać zadań');
    }
  },
);

/** Początkowy stan slice'a zadań */
const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
};

/**
 * Redux slice do zarządzania stanem zadań
 * Obsługuje operacje CRUD na zadaniach z automatycznym zapisywaniem w AsyncStorage
 */
const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    /**
     * Dodaje nowe zadanie do stanu
     * @param state - Aktualny stan
     * @param action - Payload z danymi nowego zadania (bez id, createdAt, updatedAt)
     */
    addTask: (state, action: PayloadAction<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>) => {
      const newTask: Task = {
        id: uuid.v4() as string,
        ...action.payload,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      state.tasks.push(newTask);
      state.error = null;
    },
    
    /**
     * Aktualizuje istniejące zadanie
     * @param state - Aktualny stan
     * @param action - Payload z id zadania i aktualizacjami
     */
    updateTask: (state, action: PayloadAction<{id: string; updates: Partial<Task>}>) => {
      const {id, updates} = action.payload;
      const taskIndex = state.tasks.findIndex(task => task.id === id);
      
      if (taskIndex !== -1) {
        state.tasks[taskIndex] = {
          ...state.tasks[taskIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        state.error = null;
      }
    },
    
    /**
     * Usuwa zadanie ze stanu
     * @param state - Aktualny stan
     * @param action - Payload z id zadania do usunięcia
     */
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
      state.error = null;
    },
    
    /**
     * Przełącza status ukończenia zadania
     * @param state - Aktualny stan
     * @param action - Payload z id zadania
     */
    toggleTaskCompletion: (state, action: PayloadAction<string>) => {
      const task = state.tasks.find(task => task.id === action.payload);
      if (task) {
        task.completed = !task.completed;
        task.updatedAt = new Date().toISOString();
      }
      state.error = null;
    },
    
    /**
     * Czyści błędy ze stanu
     * @param state - Aktualny stan
     */
    clearError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      // Obsługa ładowania zadań
      .addCase(loadTasks.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(loadTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Obsługa zapisywania zadań
      .addCase(saveTasks.pending, state => {
        state.loading = true;
      })
      .addCase(saveTasks.fulfilled, state => {
        state.loading = false;
      })
      .addCase(saveTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  toggleTaskCompletion,
  clearError,
} = taskSlice.actions;

export default taskSlice.reducer;