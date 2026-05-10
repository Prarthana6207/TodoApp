import { createAsyncThunk } from '@reduxjs/toolkit';

export const todoListThunk = createAsyncThunk(
  'fetch/todoList',
  async (_payload, thunkAPI) => {
    try {
      const res = await fetch('https://69fdae3730ad0a6fd1c14393.mockapi.io/todo/users');
      const data = await res.json();
      return data;
    } catch {
      return thunkAPI.rejectWithValue('Failed to fetch posts');
    }
  },
);
