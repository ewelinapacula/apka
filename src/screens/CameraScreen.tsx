import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import {Camera, CameraType} from 'expo-camera';
import {StackNavigationProp} from '@react-navigation/stack';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList} from '../types';
import {useDimensions} from '../hooks/useDimensions';

type CameraScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Camera'
>;

type CameraScreenRouteProp = RouteProp<RootStackParamList, 'Camera'>;

interface Props {
  navigation: CameraScreenNavigationProp;
  route: CameraScreenRouteProp;
}

// Ekran kamery do robienia zdjęć
const CameraScreen: React.FC<Props> = ({navigation, route}) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [type, setType] = useState(CameraType.back);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const cameraRef = useRef<Camera>(null);
  const {isLandscape} = useDimensions();

  useEffect(() => {
    // Sprawdź uprawnienia do kamery
    (async () => {
      const {status} = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const takePicture = async () => {
    if (cameraRef.current && !isCapturing) {
      setIsCapturing(true);
      try {
        const photo = await cameraRef.current.takePictureAsync({
          quality: 0.8,
          base64: false,
          skipProcessing: false,
        });
        setCapturedImage(photo.uri);
      } catch (error) {
        console.error('Błąd podczas robienia zdjęcia:', error);
        Alert.alert('Błąd', 'Nie udało się zrobić zdjęcia');
      } finally {
        setIsCapturing(false);
      }
    }
  };

  const retakePicture = () => {
    setCapturedImage(null);
  };

  const confirmPicture = () => {
    if (capturedImage) {
      // Przekaż zdjęcie z powrotem do ekranu edycji
      navigation.navigate('AddEditTask', {
        taskId: route.params?.taskId,
        imageUri: capturedImage,
      } as any);
    }
  };

  const flipCamera = () => {
    setType(current =>
      current === CameraType.back ? CameraType.front : CameraType.back,
    );
  };

  if (hasPermission === null) {
    return (
      <View style={styles.container}>
        <Text>Sprawdzanie uprawnień kamery...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Text style={styles.noPermissionText}>
          Brak dostępu do kamery
        </Text>
        <Text style={styles.noPermissionSubtext}>
          Aplikacja potrzebuje dostępu do kamery, aby robić zdjęcia do zadań.
          Proszę włączyć uprawnienia w ustawieniach urządzenia.
        </Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Wróć</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Podgląd zrobionego zdjęcia
  if (capturedImage) {
    return (
      <View style={styles.container}>
        <Image source={{uri: capturedImage}} style={styles.previewImage} />
        <View style={styles.previewActions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.retakeButton]}
            onPress={retakePicture}>
            <Text style={styles.actionButtonText}>Ponów</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.confirmButton]}
            onPress={confirmPicture}>
            <Text style={styles.actionButtonText}>Użyj</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Główny widok kamery
  return (
    <View style={styles.container}>
      <Camera
        style={[styles.camera, isLandscape && styles.landscapeCamera]}
        type={type}
        ref={cameraRef}>
        <View style={styles.cameraOverlay}>
          {/* Przycisk zmiany kamery */}
          <TouchableOpacity style={styles.flipButton} onPress={flipCamera}>
            <Text style={styles.flipButtonText}>🔄</Text>
          </TouchableOpacity>

          {/* Przyciski na dole */}
          <View style={styles.bottomControls}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}>
              <Text style={styles.backButtonText}>Anuluj</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.captureButton,
                isCapturing && styles.capturingButton,
              ]}
              onPress={takePicture}
              disabled={isCapturing}>
              <View style={styles.captureButtonInner} />
            </TouchableOpacity>

            <View style={styles.spacer} />
          </View>
        </View>
      </Camera>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  landscapeCamera: {
    aspectRatio: 16 / 9,
  },
  cameraOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'space-between',
  },
  flipButton: {
    alignSelf: 'flex-end',
    margin: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  flipButtonText: {
    fontSize: 24,
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingBottom: 40,
  },
  backButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#fff',
  },
  capturingButton: {
    opacity: 0.5,
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
  },
  spacer: {
    width: 80,
  },
  previewImage: {
    flex: 1,
    resizeMode: 'contain',
  },
  previewActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 30,
    paddingHorizontal: 40,
    backgroundColor: '#000',
  },
  actionButton: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    minWidth: 100,
    alignItems: 'center',
  },
  retakeButton: {
    backgroundColor: '#FF3B30',
  },
  confirmButton: {
    backgroundColor: '#007AFF',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  noPermissionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 16,
  },
  noPermissionSubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 30,
    marginBottom: 30,
  },
});

export default CameraScreen;
