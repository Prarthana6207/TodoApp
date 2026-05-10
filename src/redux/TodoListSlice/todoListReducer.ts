import { ActionReducerMapBuilder } from '@reduxjs/toolkit';
import type { TodoItem } from '../../screens/TodoList/@types';
import { todoListThunk } from './todoListThunk';

export type TodoListState = {
  loading: boolean;
  error: string;
  list: TodoItem[];
};

export const todoListExtraReducers = (
  builders: ActionReducerMapBuilder<TodoListState>,
) => {
  builders.addCase(todoListThunk.pending, state => {
    state.loading = true;
  });
  builders.addCase(todoListThunk.fulfilled, (state, action) => {
    state.loading = false;
    state.list = action.payload as TodoItem[];
  });
  builders.addCase(todoListThunk.rejected, (state, action) => {
    state.loading = false;
    state.error =
      typeof action.payload === 'string' ? action.payload : 'Unknown error';
  });
};
