'use client';

import React, { useEffect, useState, useCallback } from 'react';
import TodoList from './TodoList';
import Pagination from './Pagination';
import Filter from './Filter';
import TodoForm from './TodoForm';
import SyncStatus from './SyncStatus';
import { 
  getTodos, 
  addTodo, 
  updateTodo, 
  deleteTodo, 
  getSyncState, 
  saveSyncState, 
  syncWithServer 
} from '../utils/storage';
import { Todo, FilterState, SyncState } from '../types/todo';

const Home: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [filterState, setFilterState] = useState<FilterState>({
    search: '',
    status: 'all'
  });
  const [syncState, setSyncState] = useState<SyncState>(getSyncState());
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  const todosPerPage = 10;

  // Define handleSync FIRST, before any useEffect that uses it
  const handleSync = useCallback(async (): Promise<void> => {
    if (!syncState.isOnline || isSyncing) return;
    
    setIsSyncing(true);
    try {
      await syncWithServer();
      
      // Refresh data after sync
      const updatedTodos = await getTodos();
      setTodos(updatedTodos);
      
      const newSyncState = {
        ...syncState,
        pendingSync: [],
        lastSynced: new Date(),
      };
      setSyncState(newSyncState);
      saveSyncState(newSyncState);
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      setIsSyncing(false);
    }
  }, [syncState, isSyncing]);

  // Online/Offline detection
  useEffect(() => {
    const handleOnline = () => {
      const newSyncState = { ...syncState, isOnline: true };
      setSyncState(newSyncState);
      saveSyncState(newSyncState);
      
      // Auto-sync when coming online
      if (syncState.pendingSync.length > 0) {
        handleSync();
      }
    };

    const handleOffline = () => {
      const newSyncState = { ...syncState, isOnline: false };
      setSyncState(newSyncState);
      saveSyncState(newSyncState);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Force initial status check
    if (navigator.onLine !== syncState.isOnline) {
      const newSyncState = { ...syncState, isOnline: navigator.onLine };
      setSyncState(newSyncState);
      saveSyncState(newSyncState);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [syncState, handleSync]);

  // Load initial data
  useEffect(() => {
    const loadTodos = async () => {
      try {
        const storedTodos = await getTodos();
        setTodos(storedTodos);
        
        // Update sync state with pending items
        const currentSyncState = getSyncState();
        setSyncState(currentSyncState);
        
        setLoading(false);
      } catch (error) {
        console.error('Error loading todos:', error);
        setLoading(false);
      }
    };

    loadTodos();
  }, []);

  // Add todo with offline support
  const handleAdd = async (title: string): Promise<void> => {
    try {
      const newTodo = await addTodo(title);
      setTodos(prevTodos => [newTodo, ...prevTodos]);
      
      // Update sync state
      const currentSyncState = getSyncState();
      setSyncState(currentSyncState);
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  // Edit todo with offline support
  const handleEdit = async (id: number, newTitle: string): Promise<void> => {
    try {
      const updatedTodos = await updateTodo(id, { title: newTitle });
      setTodos(updatedTodos);
      
      // Update sync state
      const currentSyncState = getSyncState();
      setSyncState(currentSyncState);
    } catch (error) {
      console.error('Error editing todo:', error);
    }
  };

  // Delete todo
  const handleDelete = async (id: number): Promise<void> => {
    try {
      const updatedTodos = await deleteTodo(id);
      setTodos(updatedTodos);
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  // Toggle completion with offline support
  const handleToggle = async (id: number): Promise<void> => {
    try {
      const todo = todos.find(t => t.id === id);
      if (todo) {
        const updatedTodos = await updateTodo(id, { completed: !todo.completed });
        setTodos(updatedTodos);
        
        // Update sync state
        const currentSyncState = getSyncState();
        setSyncState(currentSyncState);
      }
    } catch (error) {
      console.error('Error toggling todo:', error);
    }
  };

  // Filter + paginate
  const filtered = todos.filter((todo: Todo) => {
    const matchSearch = todo.title.toLowerCase().includes(filterState.search.toLowerCase());
    const matchStatus =
      filterState.status === 'all' ||
      (filterState.status === 'complete' && todo.completed) ||
      (filterState.status === 'incomplete' && !todo.completed);
    return matchSearch && matchStatus;
  });

  const last = currentPage * todosPerPage;
  const first = last - todosPerPage;
  const currentTodos = filtered.slice(first, last);

  const handleSearch = (search: string): void => {
    setFilterState(prev => ({ ...prev, search }));
    setCurrentPage(1);
  };

  const handleStatusChange = (status: 'all' | 'complete' | 'incomplete'): void => {
    setFilterState(prev => ({ ...prev, status }));
    setCurrentPage(1);
  };

  return (
    <main className="max-w-3xl mx-auto px-6 py-10 bg-white/70 backdrop-blur-lg shadow-xl rounded-xl">
      <h1 className="text-3xl font-bold text-violet-700 mb-6 text-center">📋 NextJS Todos</h1>

      {/* Sync Status Component */}
      <SyncStatus 
        syncState={syncState} 
        onSync={handleSync}
        isSyncing={isSyncing}
      />

      <TodoForm onAdd={handleAdd} />

      <Filter
        search={filterState.search}
        onSearch={handleSearch}
        filterStatus={filterState.status}
        onStatusChange={handleStatusChange}
      />

      {!loading && (
        <p className="text-sm text-gray-600 mb-4">
          Showing <strong>{currentTodos.length}</strong> of <strong>{filtered.length}</strong> todo{filtered.length !== 1 ? 's' : ''}
          {syncState.pendingSync.length > 0 && !syncState.isOnline && (
            <span className="text-orange-600 ml-2">
              ({syncState.pendingSync.length} pending sync)
            </span>
          )}
        </p>
      )}

      {loading ? (
        <p className="text-center text-gray-500 animate-pulse">Loading todos...</p>
      ) : (
        <TodoList
          todos={currentTodos}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggle={handleToggle}
        />
      )}

      {filtered.length > todosPerPage && (
        <div className="mt-6">
          <Pagination
            total={filtered.length}
            perPage={todosPerPage}
            current={currentPage}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </main>
  );
};

export default Home;