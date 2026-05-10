import { createSlice } from '@reduxjs/toolkit';
import { updateTodoExtraReducers } from './updateTodoReducer';

const initialState = {
  loading: false,
  error: '',
  updatedTodo: null,
};

const updateTodoSlice = createSlice({
  name: 'updateTodo',
  initialState,
  reducers: {},
  extraReducers: updateTodoExtraReducers,
});

export default updateTodoSlice.reducer;
