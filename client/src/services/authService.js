import api from './api';

export const authService = {
  async login({ email, password }) {
    const res = await api.post('/auth/login', { email, password });
    return res.data;
  },

  async register({ name, email, password, phone }) {
    const res = await api.post('/auth/register', { name, email, password, phone });
    return res.data;
  },

  async refresh() {
    const res = await api.post('/auth/refresh');
    return res.data;
  },

  async logout() {
    await api.post('/auth/logout');
    return { success: true };
  },

  async getCurrentUser() {
    const res = await api.get('/auth/me');
    return res.data.user;
  },

  async forgotPassword({ email }) {
    const res = await api.post('/auth/forgot-password', { email });
    return res;
  },

  async resetPassword({ token, password }) {
    const res = await api.post('/auth/reset-password', { token, password });
    return res;
  },
};
