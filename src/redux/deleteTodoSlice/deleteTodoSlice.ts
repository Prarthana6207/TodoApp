import { createSlice } from '@reduxjs/toolkit';
import { deleteTodoExtraReducers } from './deleteTodoReducer';

const initialState = {
  loading: false,
  error: '',
  deletedTodo: null,
};

const deleteTodoSlice = createSlice({
  name: 'deleteTodo',
  initialState,
  reducers: {},
  extraReducers: deleteTodoExtraReducers,
});

export default deleteTodoSlice.reducer;
