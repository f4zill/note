// src/App.jsx
import React from 'react';
import AppRouter from './routes/approuter';
import Navbar from './components/navbar'; // We'll create this below
import './App.css';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header / Navbar */}
      <header>
        <Navbar />
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-6 max-w-6xl">
        <AppRouter />
      </main>

      {/* Footer (Optional) */}
      <footer className="py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Cracknote. Keep growing every day.
      </footer>
    </div>
  );
}