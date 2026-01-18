import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Stores API
export const storesApi = {
  getAll: () => api.get('/stores'),
  getById: (id: string) => api.get(`/stores/${id}`),
};

// Promotions API
export const promotionsApi = {
  getAll: (params?: { category?: string; sort?: string }) => 
    api.get('/promotions', { params }),
  getById: (id: string) => api.get(`/promotions/${id}`),
  getByCategory: (category: string) => 
    api.get(`/promotions/category/${category}`),
};

// Contacts API
export const contactsApi = {
  submitForm: (data: { name: string; email: string; message: string }) =>
    api.post('/contacts/submit', data),
};

// Newsletter API
export const newsletterApi = {
  subscribe: (email: string) =>
    api.post('/newsletter/subscribe', { email }),
};

// Content API
export const contentApi = {
  get: () => api.get('/content'),
};

// Vacancies API
export const vacanciesApi = {
  getAll: () => api.get('/vacancies'),
  getById: (id: string) => api.get(`/vacancies/${id}`),
};

export default api;
