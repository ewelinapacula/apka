import React, {useState, useEffect} from 'react';
import {View, StyleSheet, Alert} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RouteProp} from '@react-navigation/native';
import {useAppDispatch, useAppSelector} from '../hooks/redux';
import {addTask, updateTask, saveTasks} from '../store/taskSlice';
import {RootStackParamList, TaskFormData} from '../types';
import TaskForm from '../components/TaskForm';

type AddEditTaskScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'AddEditTask'
>;

type AddEditTaskScreenRouteProp = RouteProp<RootStackParamList, 'AddEditTask'>;

interface Props {
  navigation: AddEditTaskScreenNavigationProp;
  route: AddEditTaskScreenRouteProp;
}

// Ekran dodawania/edycji zadania
const AddEditTaskScreen: React.FC<Props> = ({navigation, route}) => {
  const dispatch = useAppDispatch();
  const {tasks, loading} = useAppSelector(state => state.tasks);
  const [capturedImageUri, setCapturedImageUri] = useState<string | undefined>();

  const taskId = route.params?.taskId;
  const isEditing = !!taskId;
  const task = isEditing ? tasks.find(t => t.id === taskId) : undefined;

  useEffect(() => {
    // Sprawdź czy zadanie do edycji istnieje
    if (isEditing && !task) {
      Alert.alert(
        'Błąd',
        'Nie znaleziono zadania do edycji',
        [{text: 'OK', onPress: () => navigation.goBack()}],
      );
    }
  }, [isEditing, task, navigation]);

  const handleSubmit = async (formData: TaskFormData & {imageUri?: string}) => {
    try {
      if (isEditing && task) {
        // Edytuj istniejące zadanie
        dispatch(
          updateTask({
            id: task.id,
            updates: {
              title: formData.title,
              description: formData.description,
              imageUri: formData.imageUri,
            },
          }),
        );
      } else {
        // Dodaj nowe zadanie
        dispatch(
          addTask({
            title: formData.title,
            description: formData.description,
            completed: false,
            imageUri: formData.imageUri,
          }),
        );
      }

      // Zapisz zadania do AsyncStorage
      const updatedTasks = isEditing
        ? tasks.map(t =>
            t.id === taskId
              ? {
                  ...t,
                  title: formData.title,
                  description: formData.description,
                  imageUri: formData.imageUri,
                  updatedAt: new Date().toISOString(),
                }
              : t,
          )
        : [
            ...tasks,
            {
              id: Date.now().toString(), // Temporary ID
              title: formData.title,
              description: formData.description || '',
              completed: false,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              imageUri: formData.imageUri,
            },
          ];

      await dispatch(saveTasks(updatedTasks));

      // Powróć do listy zadań
      navigation.goBack();
    } catch (error) {
      Alert.alert(
        'Błąd',
        `Nie udało się ${isEditing ? 'zaktualizować' : 'dodać'} zadania`,
      );
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  const handleTakePhoto = () => {
    navigation.navigate('Camera', {taskId});
  };

  // Obsługa powrotu z kamery
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // Sprawdź czy mamy nowe zdjęcie z kamery
      const params = route.params as any;
      if (params?.imageUri) {
        setCapturedImageUri(params.imageUri);
        // Wyczyść parametr z nawigacji
        navigation.setParams({imageUri: undefined} as any);
      }
    });

    return unsubscribe;
  }, [navigation, route.params]);

  return (
    <View style={styles.container}>
      <TaskForm
        task={task}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        onTakePhoto={handleTakePhoto}
        imageUri={capturedImageUri}
        loading={loading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

export default AddEditTaskScreen;
