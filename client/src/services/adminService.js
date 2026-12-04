import api from './api';

export const adminService = {
  async getOverview() {
    const res = await api.get('/admin/overview');
    return res.data;
  },

  async getMembers({ page = 1, limit = 10, search = '', status = 'all' } = {}) {
    const res = await api.get('/admin/members', {
      params: { page, limit, search, status },
    });
    return res.data;
  },

  async getMemberById(userId) {
    const res = await api.get(`/admin/members/${userId}`);
    return res.data.member;
  },

  async getPlans() {
    const res = await api.get('/admin/plans');
    return res.data.plans || [];
  },

  async createPlan(payload) {
    const res = await api.post('/admin/plans', payload);
    return res.data.plan;
  },

  async updatePlan(planId, payload) {
    const res = await api.patch(`/admin/plans/${planId}`, payload);
    return res.data.plan;
  },

  async setPlanStatus(planId, isActive) {
    const res = await api.patch(`/admin/plans/${planId}/status`, { isActive });
    return res.data.plan;
  },

  async getTransactions({ page = 1, limit = 10, status = 'all', search = '' } = {}) {
    const res = await api.get('/admin/payments', {
      params: { page, limit, status, search },
    });
    return res.data;
  },
};
