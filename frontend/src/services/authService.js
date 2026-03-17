import api from './api';

/**
 * Auth service: handles login, register, and user session
 */
const authService = {
  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('uf_user', JSON.stringify(data));
    return data;
  },

  register: async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    localStorage.setItem('uf_user', JSON.stringify(data));
    return data;
  },

  logout: () => {
    localStorage.removeItem('uf_user');
    localStorage.removeItem('uf_cart');
  },

  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem('uf_user') || 'null');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('uf_user');
  },

  isAdmin: () => {
    const user = JSON.parse(localStorage.getItem('uf_user') || 'null');
    return user?.role === 'admin';
  },
};

export default authService;
