import axios from 'axios';

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',
    withCredentials: true,
    timeout: 30000,
});

// Attach token
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('hh_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// On 401 - logout
API.interceptors.response.use(
    (res) => res,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('hh_token');
            localStorage.removeItem('hh_user');

            const currentPath = window.location.pathname;
            const requestUrl = error.config?.url || '';

            // Avoid redirect loops if already on a login page or the request WAS a login request
            if (currentPath === '/admin/login' || currentPath === '/auth/login' ||
                requestUrl.includes('/auth/login') || requestUrl.includes('/admin/login')) {
                return Promise.reject(error);
            }

            // If it's an admin request or we're on an admin page, go to admin login
            if (requestUrl.includes('/admin') || currentPath.startsWith('/admin')) {
                window.location.href = '/admin/login';
            } else {
                window.location.href = '/auth/login';
            }
        }
        return Promise.reject(error);
    }
);

// Auth
export const authAPI = {
    register: (data) => API.post('/auth/register', data),
    login: (data) => API.post('/auth/login', data),
    getMe: () => API.get('/auth/me'),
    googleLogin: () => { window.location.href = `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000'}/api/auth/google`; },
};

// Properties
export const propertiesAPI = {
    getAll: (params) => API.get('/properties', { params }),
    getFeatured: () => API.get('/properties/featured'),
    getById: (id) => API.get(`/properties/${id}`),
    create: (data) => API.post('/properties', data),
    update: (id, data) => API.put(`/properties/${id}`, data),
    delete: (id) => API.delete(`/properties/${id}`),
};

// Users
export const usersAPI = {
    getProfile: () => API.get('/users/profile'),
    updateProfile: (data) => API.put('/users/profile', data),
    toggleFavorite: (propertyId) => API.post(`/users/favorites/${propertyId}`),
    getFavorites: () => API.get('/users/favorites'),
    changePassword: (data) => API.put('/users/change-password', data),
};

// Bookings
export const bookingsAPI = {
    create: (data) => API.post('/bookings', data),
    getAll: () => API.get('/bookings'),
    update: (id, data) => API.put(`/bookings/${id}`, data),
};

// Payments
export const paymentsAPI = {
    createCheckout: (data) => API.post('/payments/create-checkout', data),
    getAll: () => API.get('/payments'),
    verify: (sessionId) => API.get(`/payments/verify/${sessionId}`),
};

// Reviews
export const reviewsAPI = {
    getByProperty: (propertyId) => API.get(`/reviews/${propertyId}`),
    create: (data) => API.post('/reviews', data),
    delete: (id) => API.delete(`/reviews/${id}`),
};

// Admin
export const adminAPI = {
    getStats: () => API.get('/admin/stats'),
    getUsers: (params) => API.get('/admin/users', { params }),
    updateUser: (id, data) => API.put(`/admin/users/${id}`, data),
    deleteUser: (id) => API.delete(`/admin/users/${id}`),
    getProperties: (params) => API.get('/admin/properties', { params }),
    updatePropertyStatus: (id, status) => API.put(`/admin/properties/${id}/status`, { status }),
    toggleFeatured: (id) => API.put(`/admin/properties/${id}/featured`),
    getPayments: () => API.get('/admin/payments'),
};

export default API;
