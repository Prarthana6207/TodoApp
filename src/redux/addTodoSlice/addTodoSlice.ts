import { createSlice } from '@reduxjs/toolkit';
import { AddTodoState, addTodoExtraReducers } from './addTodoReducer';

const initialState: AddTodoState = {
  loading: false,
  error: '',
  createdTodo: null,
};

const addTodoSlice = createSlice({
  name: 'addTodo',
  initialState,
  reducers: {},
  extraReducers: addTodoExtraReducers,
});

export default addTodoSlice.reducer;
