import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import type { TodoAppStackParamList } from '../screens/TodoList/@types';
import TodoList from '../screens/TodoList';
import AddTask from '../screens/AddTask';

const RootNavigation = () => {
  const Stack = createNativeStackNavigator<TodoAppStackParamList>();

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={'todoList'}>
        <Stack.Screen options={{ headerShown: false }} name="todoList" component={TodoList} />
        <Stack.Screen options={{ headerShown: false }} name="addTask" component={AddTask} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigation;
