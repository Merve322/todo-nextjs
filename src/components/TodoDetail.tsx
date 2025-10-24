'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getTodos } from '../utils/storage';
import { Todo } from '../types/todo';

const TodoDetail: React.FC = () => {
  const params = useParams();
  const router = useRouter();
  const [todo, setTodo] = useState<Todo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadTodo = async () => {
      try {
        const todos = await getTodos();
        const todoId = parseInt(params.id as string, 10);
        const found = todos.find((item: Todo) => item.id === todoId);
        setTodo(found || null);
      } catch (error) {
        console.error('Error loading todo:', error);
        setTodo(null);
      } finally {
        setLoading(false);
      }
    };

    loadTodo();
  }, [params.id]);

  const formatDate = (date: Date | undefined): string => {
    if (!date) return 'Unknown';
    return date.toLocaleString();
  };

  if (loading) {
    return (
      <div className="text-center mt-20 text-gray-500">
        Loading todo...
      </div>
    );
  }

  if (!todo) {
    return (
      <div className="text-center mt-20 p-6 max-w-md mx-auto bg-white/60 rounded-xl shadow-md backdrop-blur">
        <h2 className="text-2xl font-bold text-red-500 mb-4">Todo not found</h2>
        <p className="text-gray-600 mb-6">We couldn't find a todo with that ID.</p>
        <button
          onClick={() => router.back()}
          className="px-6 py-2 rounded-lg bg-violet-600 text-white hover:bg-violet-700 transition"
        >
          ⬅️ Go Back
        </button>
        <Link
          href="/"
          className="block mt-4 text-sm text-violet-600 hover:underline"
        >
          🏠 Back to Home
        </Link>
      </div>
    );
  }

  return (
    <section className="max-w-2xl mx-auto p-6 mt-12 bg-white/70 backdrop-blur-md shadow-lg rounded-xl">
      <h2 className="text-3xl font-semibold text-violet-700 mb-6 text-center">📝 Todo Detail</h2>

      <div className="space-y-4 text-lg text-gray-700">
        <p><span className="font-bold">ID:</span> {todo.id}</p>
        <p><span className="font-bold">Title:</span> {todo.title}</p>
        <p>
          <span className="font-bold">Status:</span>{' '}
          <span className={`font-medium ${todo.completed ? 'text-green-600' : 'text-orange-500'}`}>
            {todo.completed ? 'Completed' : 'Incomplete'}
          </span>
        </p>
        <p>
          <span className="font-bold">Created:</span>{' '}
          <span className="text-gray-600">{formatDate(todo.createdAt)}</span>
        </p>
        <p>
          <span className="font-bold">Last Updated:</span>{' '}
          <span className="text-gray-600">{formatDate(todo.updatedAt)}</span>
        </p>
        <p>
          <span className="font-bold">Version:</span>{' '}
          <span className="text-gray-600">{todo.version || 1}</span>
        </p>
        <p>
          <span className="font-bold">Sync Status:</span>{' '}
          <span className={`font-medium ${todo.synced ? 'text-green-600' : 'text-orange-500'}`}>
            {todo.synced ? '✅ Synced' : '⚡ Pending Sync'}
          </span>
        </p>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={() => router.back()}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          ⬅️ Back to List
        </button>
      </div>
    </section>
  );
};

export default TodoDetail;