import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth
export const loginUser = (data) => api.post('/login', data);
export const signupUser = (data) => api.post('/signup', data);

// Users
export const getUsers = () => api.get('/users');
export const getUserById = (id) => api.get(`/users/${id}`);
export const updateUser = (id, data) => api.put(`/users/${id}`, data);

// Pickup
export const requestPickup = (data) => api.post('/pickup', data);
export const getPickups = (params = {}) => api.get('/pickup', { params });
export const updatePickupRequest = (id, data) => api.put(`/pickup/${id}`, data);

// Orders
export const createOrder = (data) => api.post('/orders', data);
export const getOrders = (params = {}) => api.get('/orders', { params });
export const updateOrder = (id, data) => api.put(`/orders/${id}`, data);

// Notifications
export const createNotification = (data) => api.post('/notifications', data);
export const getNotifications = (userId) => api.get('/notifications', { params: { userId } });
export const markNotificationAsRead = (id) => api.put(`/notifications/${id}/read`);

// Job Postings
export const createJobPosting = (data) => api.post('/jobs', data);
export const getJobPostings = (params = {}) => api.get('/jobs', { params });
export const updateJobPosting = (id, data) => api.put(`/jobs/${id}`, data);

// Admin
export const getAdminOverview = () => api.get('/admin/overview');

export default api;
