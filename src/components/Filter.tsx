'use client';

import React from 'react';
import { Search, Filter as FilterIcon } from 'lucide-react';
import { FilterProps } from '../types/todo';

const Filter: React.FC<FilterProps> = ({ search, onSearch, filterStatus, onStatusChange }) => (
  <div className="bg-white shadow rounded-lg p-4 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    <div className="flex items-center border border-indigo-300 rounded-lg px-3 py-2 bg-indigo-50 focus-within:ring-2 focus-within:ring-indigo-500 w-full sm:w-1/2">
      <Search className="w-4 h-4 text-indigo-500 mr-2" />
      <input
        type="text"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search todos..."
        className="w-full bg-transparent focus:outline-none text-sm"
      />
    </div>

    <div className="flex items-center border border-indigo-300 rounded-lg px-3 py-2 bg-indigo-50 w-full sm:w-1/3">
      <FilterIcon className="w-4 h-4 text-indigo-500 mr-2" />
      <select
        value={filterStatus}
        onChange={(e) => onStatusChange(e.target.value as 'all' | 'complete' | 'incomplete')}
        className="w-full bg-transparent focus:outline-none text-sm text-gray-700"
      >
        <option value="all">All</option>
        <option value="complete">Complete</option>
        <option value="incomplete">Incomplete</option>
      </select>
    </div>
  </div>
);

export default Filter;