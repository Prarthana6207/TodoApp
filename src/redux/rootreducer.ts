import { combineReducers } from '@reduxjs/toolkit';
import todoListReducer from './TodoListSlice/todoListSlice';
import updateTodoReducer from './updateTodoSlice/updateTodoSlice';
import deleteTodoReducer from './deleteTodoSlice/deleteTodoSlice';
import addTodoReducer from './addTodoSlice/addTodoSlice';
const rootReducer = combineReducers({
  todoList: todoListReducer,
  updateTodo: updateTodoReducer,
  deleteTodo: deleteTodoReducer,
  addTodo: addTodoReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
