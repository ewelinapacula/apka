// Główne typy aplikacji To-Do

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  imageUri?: string; // Opcjonalne zdjęcie z kamery
}

export interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

// Typy dla nawigacji
export type RootStackParamList = {
  TaskList: undefined;
  AddEditTask: {taskId?: string};
  Camera: {taskId?: string};
};

// Typy dla formularza zadania
export interface TaskFormData {
  title: string;
  description: string;
}

// Typy błędów
export interface AppError {
  message: string;
  code?: string;
}

// Typy dla wymiarów ekranu
export interface ScreenDimensions {
  width: number;
  height: number;
  isLandscape: boolean;
}
