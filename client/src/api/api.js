import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sb_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const fetchProducts = (params = {}) =>
  api.get('/products', { params }).then((r) => r.data);

export const fetchProduct = (id) => api.get(`/products/${id}`).then((r) => r.data);

export const fetchCategories = () =>
  api.get('/products/categories').then((r) => r.data);

export const createOrder = (payload) =>
  api.post('/orders', payload).then((r) => r.data);

export const login = (payload) => api.post('/auth/login', payload).then((r) => r.data);
export const register = (payload) =>
  api.post('/auth/register', payload).then((r) => r.data);

export default api;
