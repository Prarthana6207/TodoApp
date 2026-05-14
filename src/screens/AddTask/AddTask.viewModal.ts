import { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { todoListThunk } from '../../redux/TodoListSlice/todoListThunk';
import { addTodoThunk } from '../../redux/addTodoSlice/addTodoThunk';
import { updateTodoThunk } from '../../redux/updateTodoSlice/updateTodoThunk';

type EditTodoItem = {
  id: string;
  title?: string;
  userId?: string;
  created_at?: number | string;
  updated_at?: number | string;
  completed?: boolean | string | number;
};

export const useAddTaskViewModal = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const editableTodo = route.params?.todo as EditTodoItem | undefined;

  useEffect(() => {
    setTitle(editableTodo?.title || '');
  }, [editableTodo?.id, editableTodo?.title]);

  const isEditMode = !!editableTodo?.id;

  const pageTitle = useMemo(() => {
    return isEditMode ? 'Edit Todo' : 'Add Task';
  }, [isEditMode]);

  const actionButtonTitle = useMemo(() => {
    return isEditMode ? 'Update TODO' : 'Add new TODO';
  }, [isEditMode]);

  const onPressBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onAddTodo = useCallback(async () => {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Please enter a todo title.');
      return;
    }

    setError('');

    try {
      setLoading(true);
      if (isEditMode && editableTodo?.id) {
        const updatedAt = Math.floor(Date.now() / 1000);
        await dispatch(
          updateTodoThunk({
            id: editableTodo.id,
            todo: {
              ...editableTodo,
              title: trimmedTitle,
              updated_at: updatedAt,
            },
            successCb: () => dispatch(todoListThunk(undefined) as any),
          }) as any,
        ).unwrap();
      } else {
        const payload = {
          title: trimmedTitle,
          userId: `user-${Date.now()}`,
          completed: false,
          successCb: () => dispatch(todoListThunk(undefined) as any),
        };
        await dispatch(addTodoThunk(payload) as any).unwrap();
      }

      navigation.goBack();
    } catch {
      Alert.alert(
        'Error',
        isEditMode
          ? 'Unable to update todo. Please try again.'
          : 'Unable to add todo. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }, [dispatch, navigation, title, isEditMode, editableTodo]);

  return {
    title,
    setTitle,
    loading,
    pageTitle,
    actionButtonTitle,
    onPressBack,
    onAddTodo,
    error,
    setError,
  };
};
