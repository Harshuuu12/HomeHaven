import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authAPI } from '../services/api';

const useAuthStore = create(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            loading: false,

            login: async (credentials) => {
                set({ loading: true });
                try {
                    const { data } = await authAPI.login(credentials);
                    localStorage.setItem('hh_token', data.token);
                    set({ user: data.user, token: data.token, isAuthenticated: true, loading: false });
                    return { success: true };
                } catch (err) {
                    set({ loading: false });
                    return { success: false, message: err.response?.data?.message || 'Login failed' };
                }
            },

            register: async (userData) => {
                set({ loading: true });
                try {
                    const { data } = await authAPI.register(userData);
                    localStorage.setItem('hh_token', data.token);
                    set({ user: data.user, token: data.token, isAuthenticated: true, loading: false });
                    return { success: true };
                } catch (err) {
                    set({ loading: false });
                    return { success: false, message: err.response?.data?.message || 'Registration failed' };
                }
            },

            setTokenFromOAuth: async (token) => {
                localStorage.setItem('hh_token', token);
                set({ token, loading: true });
                try {
                    const { data } = await authAPI.getMe();
                    set({ user: data.user, isAuthenticated: true, loading: false });
                } catch {
                    set({ loading: false });
                }
            },

            updateUser: (user) => set({ user }),

            logout: () => {
                localStorage.removeItem('hh_token');
                localStorage.removeItem('hh_user');
                set({ user: null, token: null, isAuthenticated: false });
            },

            checkAuth: async () => {
                const token = localStorage.getItem('hh_token');
                if (!token) return;
                try {
                    const { data } = await authAPI.getMe();
                    set({ user: data.user, token, isAuthenticated: true });
                } catch {
                    localStorage.removeItem('hh_token');
                    set({ user: null, token: null, isAuthenticated: false });
                }
            },
        }),
        { name: 'hh_auth', partialize: (state) => ({ token: state.token, user: state.user, isAuthenticated: state.isAuthenticated }) }
    )
);

export default useAuthStore;
