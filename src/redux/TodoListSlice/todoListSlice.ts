import { createSlice } from '@reduxjs/toolkit';
import { TodoListState, todoListExtraReducers } from './todoListReducer';

const initialState: TodoListState = {
  loading: false,
  error: '',
  list: [],
};

const fetchPostSlice = createSlice({
  name: 'List',
  initialState,
  reducers: {},
  extraReducers: todoListExtraReducers,
});

export default fetchPostSlice.reducer;
