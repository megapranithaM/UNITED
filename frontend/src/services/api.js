import axios from 'axios';
import { API_URL } from '../utils/constants';

/**
 * Axios instance pre-configured with base URL
 * Automatically attaches JWT token from localStorage to every request
 */
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach auth token
api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('uf_user') || 'null');
    if (user?.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('uf_user');
      // Optionally redirect to login
    }
    return Promise.reject(error);
  }
);

export default api;
