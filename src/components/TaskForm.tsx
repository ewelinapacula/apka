import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import {TaskFormData, Task} from '../types';
import {validateTaskForm} from '../utils/validation';
import {useDimensions} from '../hooks/useDimensions';

interface TaskFormProps {
  task?: Task;
  onSubmit: (data: TaskFormData & {imageUri?: string}) => void;
  onCancel: () => void;
  onTakePhoto: () => void;
  imageUri?: string;
  loading?: boolean;
}

// Komponent formularza do dodawania/edycji zadań
const TaskForm: React.FC<TaskFormProps> = ({
  task,
  onSubmit,
  onCancel,
  onTakePhoto,
  imageUri,
  loading = false,
}) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: task?.title || '',
    description: task?.description || '',
  });
  const [errors, setErrors] = useState<{title?: string; description?: string}>({});
  const {isLandscape, width} = useDimensions();

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || '',
      });
    }
  }, [task]);

  const handleSubmit = () => {
    const validation = validateTaskForm(formData.title, formData.description);
    
    if (!validation.isValid) {
      setErrors({
        title: validation.title || undefined,
        description: validation.description || undefined,
      });
      return;
    }

    setErrors({});
    onSubmit({
      ...formData,
      imageUri: imageUri || task?.imageUri,
    });
  };

  const handleTitleChange = (text: string) => {
    setFormData(prev => ({...prev, title: text}));
    if (errors.title) {
      setErrors(prev => ({...prev, title: undefined}));
    }
  };

  const handleDescriptionChange = (text: string) => {
    setFormData(prev => ({...prev, description: text}));
    if (errors.description) {
      setErrors(prev => ({...prev, description: undefined}));
    }
  };

  const currentImageUri = imageUri || task?.imageUri;

  return (
    <ScrollView style={styles.container}>
      <View style={[styles.form, isLandscape && {paddingHorizontal: width * 0.1}]}>
        {/* Pole tytułu */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Tytuł zadania *</Text>
          <TextInput
            style={[styles.input, errors.title && styles.inputError]}
            value={formData.title}
            onChangeText={handleTitleChange}
            placeholder="Wprowadź tytuł zadania..."
            maxLength={100}
            editable={!loading}
          />
          {errors.title && <Text style={styles.errorText}>{errors.title}</Text>}
        </View>

        {/* Pole opisu */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Opis (opcjonalny)</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              errors.description && styles.inputError,
            ]}
            value={formData.description}
            onChangeText={handleDescriptionChange}
            placeholder="Wprowadź opis zadania..."
            multiline
            numberOfLines={4}
            maxLength={500}
            editable={!loading}
          />
          {errors.description && (
            <Text style={styles.errorText}>{errors.description}</Text>
          )}
        </View>

        {/* Sekcja zdjęcia */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Zdjęcie (opcjonalne)</Text>
          <TouchableOpacity
            style={styles.photoButton}
            onPress={onTakePhoto}
            disabled={loading}>
            <Text style={styles.photoButtonText}>
              {currentImageUri ? 'Zmień zdjęcie' : 'Dodaj zdjęcie'}
            </Text>
          </TouchableOpacity>
          {currentImageUri && (
            <View style={styles.imagePreview}>
              <Image source={{uri: currentImageUri}} style={styles.previewImage} />
              <TouchableOpacity
                style={styles.removeImageButton}
                onPress={() => {
                  Alert.alert(
                    'Usuń zdjęcie',
                    'Czy chcesz usunąć to zdjęcie?',
                    [
                      {text: 'Anuluj', style: 'cancel'},
                      {text: 'Usuń', onPress: () => {
                        // Tutaj można dodać logikę usuwania zdjęcia
                      }},
                    ],
                  );
                }}>
                <Text style={styles.removeImageText}>Usuń zdjęcie</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Przyciski akcji */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={onCancel}
            disabled={loading}>
            <Text style={styles.cancelButtonText}>Anuluj</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.submitButton]}
            onPress={handleSubmit}
            disabled={loading}>
            <Text style={styles.submitButtonText}>
              {loading ? 'Zapisywanie...' : task ? 'Zaktualizuj' : 'Dodaj'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  form: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  inputError: {
    borderColor: '#FF3B30',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 14,
    marginTop: 4,
  },
  photoButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  photoButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  imagePreview: {
    marginTop: 12,
    alignItems: 'center',
  },
  previewImage: {
    width: 200,
    height: 200,
    borderRadius: 8,
    marginBottom: 8,
  },
  removeImageButton: {
    backgroundColor: '#FF3B30',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  removeImageText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  cancelButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#007AFF',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default TaskForm;
