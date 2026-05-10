import { ActionReducerMapBuilder } from '@reduxjs/toolkit';
import { addTodoThunk } from './addTodoThunk';
import { TodoItem } from '../../screens/TodoList/@types';

export type AddTodoState = {
  loading: boolean;
  error: string;
  createdTodo: TodoItem | null;
};

export const addTodoExtraReducers = (builder: ActionReducerMapBuilder<AddTodoState>) => {
  builder.addCase(addTodoThunk.pending, state => {
    state.loading = true;
    state.error = '';
  });

  builder.addCase(addTodoThunk.fulfilled, (state, action) => {
    state.loading = false;
    state.createdTodo = action.payload;
  });

  builder.addCase(addTodoThunk.rejected, (state, action) => {
    state.loading = false;
    state.error =
      typeof action.payload === 'string' ? action.payload : 'Unknown error';
  });
};
