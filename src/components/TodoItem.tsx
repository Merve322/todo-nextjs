// src/components/TodoItem.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, Clock, Edit2, Trash2, Save, X, Zap } from 'lucide-react';
import { TodoItemProps } from '../types/todo';

const TodoItem: React.FC<TodoItemProps> = ({ todo, onEdit, onDelete, onToggle }) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editedTitle, setEditedTitle] = useState<string>(todo.title);

  const handleSave = () => {
    if (!editedTitle.trim()) return;
    onEdit(todo.id, editedTitle);
    setIsEditing(false);
  };

  return (
    <li className="p-4 rounded-lg bg-linear-to-r from-white via-indigo-50 to-white shadow hover:shadow-md transition">
      <div className="flex justify-between items-start sm:items-center gap-4 flex-col sm:flex-row">
        <div className="flex items-center gap-2 flex-1">
          {isEditing ? (
            <input
              className="flex-1 px-3 py-1 border border-indigo-300 rounded-md text-sm"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              autoFocus
            />
          ) : (
            <Link
              href={`/todos/${todo.id}`}
              className="flex items-center gap-2 flex-1 text-sm sm:text-base font-medium text-gray-800 hover:text-indigo-700"
            >
              <span className={`${todo.completed ? 'line-through text-gray-500' : ''}`}>
                #{todo.id} - {todo.title}
              </span>
              {/* Sync Status Indicator */}
              {!todo.synced && (
                <div className="group relative flex items-center">
                  <Zap 
                    size={14} 
                    className="text-orange-500 shrink-0" 
                  />
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                    Pending sync - changes not saved to server
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                  </div>
                </div>
              )}
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2 text-sm flex-wrap">
          <button
            onClick={() => onToggle(todo.id)}
            className="flex items-center gap-1 px-2 py-1 rounded-md border border-gray-200 hover:bg-gray-100 transition text-xs"
            aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
          >
            {todo.completed ? (
              <>
                <CheckCircle size={14} className="text-green-500" />
                <span className="text-green-600">Done</span>
              </>
            ) : (
              <>
                <Clock size={14} className="text-yellow-500" />
                <span className="text-yellow-600">Pending</span>
              </>
            )}
          </button>

          {isEditing ? (
            <>
              <button 
                onClick={handleSave} 
                className="text-green-600 hover:text-green-800" 
                aria-label="Save changes"
              >
                <Save size={16} />
              </button>
              <button 
                onClick={() => setIsEditing(false)} 
                className="text-gray-500 hover:text-gray-700" 
                aria-label="Cancel editing"
              >
                <X size={16} />
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => setIsEditing(true)} 
                className="text-blue-500 hover:text-blue-700" 
                aria-label="Edit todo"
              >
                <Edit2 size={16} />
              </button>
              <button 
                onClick={() => onDelete(todo.id)} 
                className="text-red-500 hover:text-red-700" 
                aria-label="Delete todo"
              >
                <Trash2 size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </li>
  );
};

export default TodoItem;