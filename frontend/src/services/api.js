import axios from 'axios';

const API_URL = 'http://localhost:8080';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const userAPI = {
  getProfile: () => api.get('/user/profile'),
  deposit: (amount) => api.post('/user/deposit', { amount }),
  transfer: (data) => api.post('/user/transfer', data),
  getTransactions: () => api.get('/user/transactions'),
};

export const adminAPI = {
  getUsers: () => api.get('/admin/users'),
  getTransactions: () => api.get('/admin/transactions'),
  blockUser: (userId) => api.put(`/admin/block/${userId}`),
  unblockUser: (userId) => api.put(`/admin/unblock/${userId}`),
  getStats: () => api.get('/admin/stats'),
};

export default api;
