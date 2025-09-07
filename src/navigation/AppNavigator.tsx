import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {RootStackParamList} from '../types';

// Importy ekranów
import TaskListScreen from '../screens/TaskListScreen';
import AddEditTaskScreen from '../screens/AddEditTaskScreen';
import CameraScreen from '../screens/CameraScreen';

const Stack = createStackNavigator<RootStackParamList>();

// Główny navigator aplikacji
const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="TaskList"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerBackTitleVisible: false,
        }}>
        <Stack.Screen
          name="TaskList"
          component={TaskListScreen}
          options={{
            title: 'Moje Zadania',
            headerTitleAlign: 'center',
          }}
        />
        <Stack.Screen
          name="AddEditTask"
          component={AddEditTaskScreen}
          options={({route}) => ({
            title: route.params?.taskId ? 'Edytuj Zadanie' : 'Nowe Zadanie',
            headerTitleAlign: 'center',
          })}
        />
        <Stack.Screen
          name="Camera"
          component={CameraScreen}
          options={{
            title: 'Zrób Zdjęcie',
            headerTitleAlign: 'center',
            presentation: 'modal',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
