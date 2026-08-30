import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../services/api';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const { data } = await api.post('/auth/login', { email, password });
          set({ user: data.data.user, token: data.data.token, isAuthenticated: true, isLoading: false });
          return { ok: true };
        } catch (err) {
          const message = err.response?.data?.error?.message || 'Login failed';
          set({ isLoading: false, error: message });
          return { ok: false, message };
        }
      },

      register: async (name, email, password) => {
        set({ isLoading: true, error: null });
        try {
          const { data } = await api.post('/auth/register', { name, email, password });
          set({ user: data.data.user, token: data.data.token, isAuthenticated: true, isLoading: false });
          return { ok: true };
        } catch (err) {
          const message = err.response?.data?.error?.message || 'Registration failed';
          set({ isLoading: false, error: message });
          return { ok: false, message };
        }
      },

      fetchMe: async () => {
        if (!get().token) return;
        try {
          const { data } = await api.get('/auth/me');
          set({ user: data.data, isAuthenticated: true });
        } catch {
          set({ user: null, token: null, isAuthenticated: false });
        }
      },

      logout: () => set({ user: null, token: null, isAuthenticated: false }),
    }),
    { name: 'synapseops-auth' }
  )
);
