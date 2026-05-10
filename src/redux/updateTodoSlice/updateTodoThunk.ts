import { createAsyncThunk } from '@reduxjs/toolkit';

type UpdateTodoPayload = {
  id: string;
  todo: Record<string, any>;
  successCb?: () => void;
};

export const updateTodoThunk = createAsyncThunk(
  'todo/updateTodo',
  async ({ id, todo, successCb }: UpdateTodoPayload, thunkAPI) => {
    try {
      const response = await fetch(
        `https://69fdae3730ad0a6fd1c14393.mockapi.io/todo/users/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(todo),
        },
      );

      if (!response.ok) {
        throw new Error('Failed to update todo');
      }

      const data = await response.json();
      successCb?.();
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error instanceof Error ? error.message : 'Failed to update todo',
      );
    }
  },
);
