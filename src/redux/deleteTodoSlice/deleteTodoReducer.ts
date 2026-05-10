import { ActionReducerMapBuilder } from '@reduxjs/toolkit';
import { deleteTodoThunk } from './deleteTodoThunk';

export const deleteTodoExtraReducers = (builder: ActionReducerMapBuilder<any>) => {
  builder.addCase(deleteTodoThunk.pending, state => {
    state.loading = true;
    state.error = '';
  });

  builder.addCase(deleteTodoThunk.fulfilled, (state, action) => {
    state.loading = false;
    state.deletedTodo = action.payload;
  });

  builder.addCase(deleteTodoThunk.rejected, (state, action) => {
    state.loading = false;
    state.error = action.payload?.toString() || 'Unknown error';
  });
};
