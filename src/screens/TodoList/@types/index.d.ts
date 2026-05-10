import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export interface TodoItem {
  id: string;
  title?: string;
  name?: string;
  time?: string;
  userId?: string;
  created_at?: string;
  updated_at?: string | number;
  completed?: boolean;
}

export interface TodoSection {
  title: string;
  dateLabel: string;
  data: TodoItem[];
}

/** Root stack routes used when navigating from the todo list screen. */
export type TodoAppStackParamList = {
  todoList: undefined;
  addTask: { todo?: TodoItem };
};

export type TodoListNavigationProp = NativeStackNavigationProp<
  TodoAppStackParamList,
  'todoList'
>;
