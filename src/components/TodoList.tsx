'use client';

import React from 'react';
import TodoItem from './TodoItem';
import { TodoListProps } from '../types/todo';

const TodoList: React.FC<TodoListProps> = ({ todos, onEdit, onDelete, onToggle }) => (
  <ul className="space-y-3">
    {todos.map((todo) => (
      <TodoItem
        key={todo.id}
        todo={todo}
        onEdit={onEdit}
        onDelete={onDelete}
        onToggle={onToggle}
      />
    ))}
  </ul>
);

export default TodoList;