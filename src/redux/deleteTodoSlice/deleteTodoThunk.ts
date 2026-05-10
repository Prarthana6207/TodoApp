import { createAsyncThunk } from '@reduxjs/toolkit';

type DeleteTodoPayload = {
  id: string;
  successCb?: () => void;
};

export const deleteTodoThunk = createAsyncThunk(
  'todo/deleteTodo',
  async ({ id, successCb }: DeleteTodoPayload, thunkAPI) => {
    try {
      const response = await fetch(
        `https://69fdae3730ad0a6fd1c14393.mockapi.io/todo/users/${id}`,
        {
          method: 'DELETE',
        },
      );

      if (!response.ok) {
        throw new Error('Failed to delete todo');
      }

      const data = await response.json();
      successCb?.();
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error instanceof Error ? error.message : 'Failed to delete todo',
      );
    }
  },
);
