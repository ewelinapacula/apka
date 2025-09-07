import {configureStore} from '@reduxjs/toolkit';
import taskReducer, {
  addTask,
  updateTask,
  deleteTask,
  toggleTaskCompletion,
  clearError,
} from '../../src/store/taskSlice';
import {Task} from '../../src/types';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));

// Mock react-native-uuid
jest.mock('react-native-uuid', () => ({
  v4: () => 'test-uuid-123',
}));

describe('Task Slice', () => {
  let store: ReturnType<typeof configureStore>;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        tasks: taskReducer,
      },
    });
  });

  describe('addTask', () => {
    it('should add a new task', () => {
      const taskData = {
        title: 'Test Task',
        description: 'Test Description',
        completed: false,
      };

      store.dispatch(addTask(taskData));

      const state = store.getState().tasks;
      expect(state.tasks).toHaveLength(1);
      expect(state.tasks[0]).toMatchObject({
        id: 'test-uuid-123',
        title: 'Test Task',
        description: 'Test Description',
        completed: false,
      });
      expect(state.tasks[0].createdAt).toBeDefined();
      expect(state.tasks[0].updatedAt).toBeDefined();
      expect(state.error).toBeNull();
    });
  });

  describe('updateTask', () => {
    it('should update existing task', () => {
      // First add a task
      store.dispatch(
        addTask({
          title: 'Original Title',
          description: 'Original Description',
          completed: false,
        }),
      );

      // Then update it
      store.dispatch(
        updateTask({
          id: 'test-uuid-123',
          updates: {
            title: 'Updated Title',
            completed: true,
          },
        }),
      );

      const state = store.getState().tasks;
      expect(state.tasks[0].title).toBe('Updated Title');
      expect(state.tasks[0].completed).toBe(true);
      expect(state.tasks[0].description).toBe('Original Description');
      expect(state.error).toBeNull();
    });

    it('should not update non-existing task', () => {
      store.dispatch(
        updateTask({
          id: 'non-existing-id',
          updates: {title: 'Updated Title'},
        }),
      );

      const state = store.getState().tasks;
      expect(state.tasks).toHaveLength(0);
    });
  });

  describe('deleteTask', () => {
    it('should delete task by id', () => {
      // Add a task
      store.dispatch(
        addTask({
          title: 'Task 1',
          description: '',
          completed: false,
        }),
      );

      // Delete the task
      store.dispatch(deleteTask('test-uuid-123'));

      const state = store.getState().tasks;
      expect(state.tasks).toHaveLength(0);
      expect(state.error).toBeNull();
    });
  });

  describe('toggleTaskCompletion', () => {
    it('should toggle task completion status', () => {
      // Add a task
      store.dispatch(
        addTask({
          title: 'Test Task',
          description: '',
          completed: false,
        }),
      );

      // Toggle completion
      store.dispatch(toggleTaskCompletion('test-uuid-123'));

      let state = store.getState().tasks;
      expect(state.tasks[0].completed).toBe(true);

      // Toggle again
      store.dispatch(toggleTaskCompletion('test-uuid-123'));

      state = store.getState().tasks;
      expect(state.tasks[0].completed).toBe(false);
      expect(state.error).toBeNull();
    });
  });

  describe('clearError', () => {
    it('should clear error state', () => {
      // Manually set error state
      const stateWithError = {
        tasks: [],
        loading: false,
        error: 'Test error',
      };

      const action = clearError();
      const newState = taskReducer(stateWithError, action);

      expect(newState.error).toBeNull();
    });
  });
});
