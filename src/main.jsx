// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // ← Import this
import App from './App.jsx';
import './index.css';
import { LearningProvider } from './context/LearningContext.jsx';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter> {/* ✅ Wrap here */}
      <LearningProvider>
        <App />
      </LearningProvider>
    </BrowserRouter>
  </React.StrictMode>
);