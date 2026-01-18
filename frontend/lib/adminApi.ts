import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const adminApi = axios.create({
  baseURL: `${API_URL}/admin`,
  headers: {
    'Content-Type': 'application/json',
  },
});

adminApi.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = window.localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export const adminAuthApi = {
  login: (username: string, password: string) =>
    adminApi.post('/login', { username, password }),
  me: () => adminApi.get('/me'),
  logout: () => adminApi.post('/logout'),
};

export const adminPromotionsApi = {
  getAll: () => adminApi.get('/promotions'),
  create: (data: any) => adminApi.post('/promotions', data),
  update: (id: string, data: any) => adminApi.put(`/promotions/${id}`, data),
  remove: (id: string) => adminApi.delete(`/promotions/${id}`),
};

export const adminStoresApi = {
  getAll: () => adminApi.get('/stores'),
  create: (data: any) => adminApi.post('/stores', data),
  update: (id: string, data: any) => adminApi.put(`/stores/${id}`, data),
  remove: (id: string) => adminApi.delete(`/stores/${id}`),
};

export const adminContactsApi = {
  getAll: () => adminApi.get('/contacts'),
  updateStatus: (id: string, status: string) =>
    adminApi.put(`/contacts/${id}/status`, { status }),
};

export const adminNewsletterApi = {
  getAll: () => adminApi.get('/newsletter'),
};

export const adminContentApi = {
  get: () => adminApi.get('/content'),
  update: (data: any) => adminApi.put('/content', data),
};

export const adminUploadApi = {
  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return adminApi.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export const adminVacanciesApi = {
  getAll: () => adminApi.get('/vacancies'),
  create: (data: any) => adminApi.post('/vacancies', data),
  update: (id: string, data: any) => adminApi.put(`/vacancies/${id}`, data),
  remove: (id: string) => adminApi.delete(`/vacancies/${id}`),
};

export default adminApi;
