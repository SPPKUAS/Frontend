import axios from 'axios';

// Alamat backend NestJS (prefix global "api", port default 3000).
// Bisa diganti lewat file .env: VITE_API_URL=http://localhost:3000/api
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api',
});

// Sisipkan token login di setiap request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
