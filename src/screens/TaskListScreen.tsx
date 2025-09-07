import React, {useEffect, useState} from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useAppDispatch, useAppSelector} from '../hooks/redux';
import {useDimensions} from '../hooks/useDimensions';
import {
  loadTasks,
  saveTasks,
  toggleTaskCompletion,
  deleteTask,
  clearError,
} from '../store/taskSlice';
import {RootStackParamList, Task} from '../types';
import TaskItem from '../components/TaskItem';
import LoadingSpinner from '../components/LoadingSpinner';

type TaskListScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'TaskList'
>;

interface Props {
  navigation: TaskListScreenNavigationProp;
}

// Główny ekran z listą zadań
const TaskListScreen: React.FC<Props> = ({navigation}) => {
  const dispatch = useAppDispatch();
  const {tasks, loading, error} = useAppSelector(state => state.tasks);
  const {isLandscape} = useDimensions();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    // Załaduj zadania przy starcie aplikacji
    dispatch(loadTasks());
  }, [dispatch]);

  useEffect(() => {
    // Pokaż błąd jeśli wystąpił
    if (error) {
      Alert.alert('Błąd', error, [
        {text: 'OK', onPress: () => dispatch(clearError())},
      ]);
    }
  }, [error, dispatch]);

  // Automatyczne zapisywanie przy zmianie zadań
  useEffect(() => {
    if (tasks.length > 0) {
      dispatch(saveTasks(tasks));
    }
  }, [tasks, dispatch]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await dispatch(loadTasks());
    setRefreshing(false);
  };

  const handleToggleComplete = (id: string) => {
    dispatch(toggleTaskCompletion(id));
  };

  const handleEditTask = (id: string) => {
    navigation.navigate('AddEditTask', {taskId: id});
  };

  const handleDeleteTask = (id: string) => {
    dispatch(deleteTask(id));
  };

  const handleAddTask = () => {
    navigation.navigate('AddEditTask', {});
  };

  const renderTask = ({item}: {item: Task}) => (
    <TaskItem
      task={item}
      onToggleComplete={handleToggleComplete}
      onEdit={handleEditTask}
      onDelete={handleDeleteTask}
    />
  );

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>Brak zadań</Text>
      <Text style={styles.emptyMessage}>
        Dodaj swoje pierwsze zadanie, aby zacząć!
      </Text>
      <TouchableOpacity style={styles.emptyButton} onPress={handleAddTask}>
        <Text style={styles.emptyButtonText}>Dodaj zadanie</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading && tasks.length === 0) {
    return <LoadingSpinner message="Ładowanie zadań..." />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        renderItem={renderTask}
        keyExtractor={item => item.id}
        contentContainerStyle={[
          styles.listContainer,
          tasks.length === 0 && styles.emptyListContainer,
        ]}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={renderEmptyList}
        showsVerticalScrollIndicator={false}
        numColumns={isLandscape ? 2 : 1}
        key={isLandscape ? 'landscape' : 'portrait'} // Force re-render on orientation change
      />

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[
          styles.fab,
          isLandscape && styles.fabLandscape,
        ]}
        onPress={handleAddTask}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContainer: {
    paddingVertical: 16,
  },
  emptyListContainer: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  emptyMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  emptyButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
  },
  emptyButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabLandscape: {
    bottom: 20,
    right: 40,
  },
  fabText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '300',
    lineHeight: 32,
  },
});

export default TaskListScreen;
