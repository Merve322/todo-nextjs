'use client';

import React from 'react';
import { PaginationProps } from '../types/todo';

const Pagination: React.FC<PaginationProps> = ({ total, perPage, current, onPageChange }) => {
  const pages = Math.ceil(total / perPage);
  const numbers = Array.from({ length: pages }, (_, i) => i + 1);

  return (
    <div className="flex flex-wrap gap-2 mt-6 justify-center">
      {numbers.map((num) => (
        <button
          key={num}
          onClick={() => onPageChange(num)}
          className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 ${
            num === current
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-white text-indigo-600 border-indigo-300 hover:bg-indigo-50'
          }`}
        >
          {num}
        </button>
      ))}
    </div>
  );
};

export default Pagination;