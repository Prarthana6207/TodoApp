import { createAsyncThunk } from '@reduxjs/toolkit';
import type { TodoItem } from '../../screens/TodoList/@types';

type AddTodoPayload = {
  title: string;
  userId: string;
  completed?: boolean;
  successCb?: () => void;
};

export const addTodoThunk = createAsyncThunk<TodoItem, AddTodoPayload>(
  'todo/addTodo',
  async ({ title, userId, completed = false, successCb }: AddTodoPayload, thunkAPI) => {
    try {
      const createdAt = Math.floor(Date.now() / 1000);
      const response = await fetch('https://69fdae3730ad0a6fd1c14393.mockapi.io/todo/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          created_at: createdAt,
          title,
          userId,
          completed,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to add todo');
      }

      const data = (await response.json()) as TodoItem;
      successCb?.();
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error instanceof Error ? error.message : 'Failed to add todo');
    }
  },
);
