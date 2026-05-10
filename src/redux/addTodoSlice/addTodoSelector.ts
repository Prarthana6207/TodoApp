import type { RootState } from '../rootreducer';

export const selectAddTodoLoading = (state: RootState) => state.addTodo.loading;
export const selectAddTodoError = (state: RootState) => state.addTodo.error;
