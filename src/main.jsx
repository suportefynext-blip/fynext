// src/main.jsx (Sem alterações, pois o alias foi configurado)
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App'; // <-- Agora resolve corretamente para src/App.jsx
import '@/index.css'; // <-- Agora resolve corretamente para src/index.css

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
);