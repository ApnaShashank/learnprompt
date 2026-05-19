import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor - add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data: any) => api.put('/auth/profile', data),
  changePassword: (data: any) => api.put('/auth/change-password', data)
};

// Admin API
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getAnalytics: (params?: any) => api.get('/admin/analytics', { params }),
  
  // Users
  getUsers: (params?: any) => api.get('/admin/users', { params }),
  getUser: (id: string) => api.get(`/admin/users/${id}`),
  updateUser: (id: string, data: any) => api.put(`/admin/users/${id}`, data),
  deleteUser: (id: string) => api.delete(`/admin/users/${id}`),
  getUserActivity: (id: string, params?: any) => api.get(`/admin/users/${id}/activity`, { params }),
  
  // Prompts
  getPrompts: (params?: any) => api.get('/admin/prompts', { params }),
  updatePromptStatus: (id: string, data: any) => api.put(`/admin/prompts/${id}/status`, data),
  deletePrompt: (id: string) => api.delete(`/admin/prompts/${id}`)
};

// Prompts API
export const promptsAPI = {
  getPrompts: (params?: any) => api.get('/prompts', { params }),
  getPrompt: (id: string) => api.get(`/prompts/${id}`),
  createPrompt: (data: any) => api.post('/prompts', data),
  updatePrompt: (id: string, data: any) => api.put(`/prompts/${id}`, data),
  deletePrompt: (id: string) => api.delete(`/prompts/${id}`),
  likePrompt: (id: string) => api.post(`/prompts/${id}/like`)
};

// Tools API
export const toolsAPI = {
  useTool: (data: any) => api.post('/tools/use', data),
  getHistory: (params?: any) => api.get('/tools/history', { params })
};

export default api;
