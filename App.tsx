import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {Provider} from 'react-redux';
import {store} from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import ErrorBoundary from './src/components/ErrorBoundary';

// Główny komponent aplikacji
export default function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <StatusBar style="light" backgroundColor="#007AFF" />
        <AppNavigator />
      </Provider>
    </ErrorBoundary>
  );
}
