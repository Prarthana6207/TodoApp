import type { TodoItem } from '../../screens/TodoList/@types';
import type { RootState } from '../rootreducer';

export const selectTodoList = (state: RootState): TodoItem[] => state.todoList.list;

export const selectTodoListLoading = (state: RootState): boolean => state.todoList.loading;

export const selectTodoListError = (state: RootState): string => state.todoList.error;
