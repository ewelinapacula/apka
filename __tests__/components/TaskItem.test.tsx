import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {Alert} from 'react-native';
import TaskItem from '../../src/components/TaskItem';
import {Task} from '../../src/types';

// Mock Alert
jest.spyOn(Alert, 'alert');

// Mock hooks
jest.mock('../../src/hooks/useDimensions', () => ({
  useDimensions: () => ({
    width: 375,
    height: 812,
    isLandscape: false,
  }),
}));

describe('TaskItem', () => {
  const mockTask: Task = {
    id: '1',
    title: 'Test Task',
    description: 'Test Description',
    completed: false,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  };

  const mockProps = {
    task: mockTask,
    onToggleComplete: jest.fn(),
    onEdit: jest.fn(),
    onDelete: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders task information correctly', () => {
    const {getByText} = render(<TaskItem {...mockProps} />);

    expect(getByText('Test Task')).toBeDefined();
    expect(getByText('Test Description')).toBeDefined();
    expect(getByText('Utworzono: 01.01.2024')).toBeDefined();
  });

  it('renders completed task with appropriate styling', () => {
    const completedTask = {...mockTask, completed: true};
    const {getByText} = render(
      <TaskItem {...mockProps} task={completedTask} />,
    );

    const title = getByText('Test Task');
    expect(title.props.style).toContainEqual(
      expect.objectContaining({
        textDecorationLine: 'line-through',
        color: '#999',
      }),
    );
  });

  it('calls onToggleComplete when checkbox is pressed', () => {
    const {getByTestId} = render(<TaskItem {...mockProps} />);

    // We need to add testID to the checkbox in the component
    // For now, we'll test by finding the touchable component
    const checkboxes = render(<TaskItem {...mockProps} />).UNSAFE_getAllByType(
      require('react-native').TouchableOpacity,
    );
    const checkbox = checkboxes[0]; // First TouchableOpacity should be checkbox

    fireEvent.press(checkbox);
    expect(mockProps.onToggleComplete).toHaveBeenCalledWith('1');
  });

  it('calls onEdit when edit button is pressed', () => {
    const {getByText} = render(<TaskItem {...mockProps} />);

    fireEvent.press(getByText('Edytuj'));
    expect(mockProps.onEdit).toHaveBeenCalledWith('1');
  });

  it('shows confirmation alert when delete button is pressed', () => {
    const {getByText} = render(<TaskItem {...mockProps} />);

    fireEvent.press(getByText('Usuń'));
    expect(Alert.alert).toHaveBeenCalledWith(
      'Usuń zadanie',
      'Czy na pewno chcesz usunąć to zadanie?',
      expect.arrayContaining([
        expect.objectContaining({text: 'Anuluj', style: 'cancel'}),
        expect.objectContaining({
          text: 'Usuń',
          style: 'destructive',
          onPress: expect.any(Function),
        }),
      ]),
    );
  });

  it('renders task with image when imageUri is provided', () => {
    const taskWithImage = {...mockTask, imageUri: 'test-image-uri'};
    const {UNSAFE_getByType} = render(
      <TaskItem {...mockProps} task={taskWithImage} />,
    );

    const image = UNSAFE_getByType(require('react-native').Image);
    expect(image.props.source).toEqual({uri: 'test-image-uri'});
  });

  it('does not render image when imageUri is not provided', () => {
    const {UNSAFE_queryByType} = render(<TaskItem {...mockProps} />);

    const images = UNSAFE_queryByType(require('react-native').Image);
    expect(images).toBeNull();
  });
});
