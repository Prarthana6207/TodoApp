import { ActionReducerMapBuilder } from '@reduxjs/toolkit';
import { updateTodoThunk } from './updateTodoThunk';

export const updateTodoExtraReducers = (builder: ActionReducerMapBuilder<any>) => {
  builder.addCase(updateTodoThunk.pending, state => {
    state.loading = true;
    state.error = '';
  });

  builder.addCase(updateTodoThunk.fulfilled, (state, action) => {
    state.loading = false;
    state.updatedTodo = action.payload;
  });

  builder.addCase(updateTodoThunk.rejected, (state, action) => {
    state.loading = false;
    state.error = action.payload?.toString() || 'Unknown error';
  });
};
