import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';
import './index.css';
import App from './App.jsx';

// Configure live API base URL when hosted (e.g. Render / Railway / Vercel)
const isLocalhost =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (isLocalhost ? '' : 'https://smartwork-backend-8fwj.onrender.com');
if (API_BASE_URL) {
  // Strip trailing slash if entered
  axios.defaults.baseURL = API_BASE_URL.replace(/\/+$/, '');
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
