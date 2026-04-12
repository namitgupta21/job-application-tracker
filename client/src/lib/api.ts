import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ||'http://localhost:5000/api',
});

// This interceptor automatically adds your JWT token to the headers 
// of every request if it exists in your browser's storage.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;