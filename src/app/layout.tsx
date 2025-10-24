// src/app/layout.tsx
import React from 'react';
import ErrorBoundary from '../components/ErrorBoundary';
import './globals.css';

export const metadata = {
  title: 'Todo App - NextJS',
  description: 'A modern todo app built with NextJS',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-linear-to-br from-blue-50 to-violet-100 text-gray-800 font-sans">
        <ErrorBoundary>
          <header className="bg-linear-to-r from-indigo-500 to-violet-600 text-white py-5 shadow-lg">
            <nav className="flex justify-between items-center max-w-5xl mx-auto px-4">
              <h1 className="text-2xl font-bold tracking-tight">Todo App</h1>
            </nav>
          </header>

          <main className="px-4 py-8 max-w-5xl mx-auto">
            {children}
          </main>

          <footer className="text-center text-xs text-gray-500 py-6 border-t mt-10">
            &copy; {new Date().getFullYear()} Merveille's Todo App. All rights reserved.
          </footer>
        </ErrorBoundary>
      </body>
    </html>
  );
}