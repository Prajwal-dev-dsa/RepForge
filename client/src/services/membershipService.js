import api from './api';

export const membershipService = {
  async getPlans() {
    const res = await api.get('/plans');
    return res.data.plans || [];
  },

  async getPlanByIdOrSlug(identifier) {
    const res = await api.get(`/plans/${encodeURIComponent(identifier)}`);
    return res.data.plan;
  },

  async getMyMembershipSummary() {
    const res = await api.get('/memberships/me');
    return res.data;
  },
};
