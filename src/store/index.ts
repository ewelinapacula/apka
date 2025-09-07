import {configureStore} from '@reduxjs/toolkit';
import taskReducer from './taskSlice';

// Konfiguracja głównego store Redux
export const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignoruj te ścieżki akcji w sprawdzaniu serializacji
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
