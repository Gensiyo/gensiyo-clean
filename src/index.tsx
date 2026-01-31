import React from 'react';
import ReactDOM from 'react-dom/client';
import './i18n'; // ← 在这里导入！越早越好
import App from './App';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

