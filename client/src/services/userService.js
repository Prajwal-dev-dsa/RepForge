import api from './api';
import { membershipService } from './membershipService';
import { paymentService } from './paymentService';

export const userService = {
  async getProfile() {
    const res = await api.get('/users/me');
    return res.data.user;
  },

  async updateProfile(profileData) {
    const res = await api.patch('/users/me', {
      name: profileData.name,
      phone: profileData.phone,
    });
    return res.data.user;
  },

  async changePassword({ currentPassword, newPassword }) {
    const res = await api.patch('/users/me/password', {
      currentPassword,
      newPassword,
    });
    return res;
  },

  async getDashboardSummary() {
    const [membershipData, paymentData] = await Promise.all([
      membershipService.getMyMembershipSummary(),
      paymentService.getMyPayments({ page: 1, limit: 20, status: 'all' }),
    ]);

    const capturedPayments = (paymentData.items || []).filter((p) => p.status === 'captured');
    const totalSpentPaise = capturedPayments.reduce((sum, p) => sum + (p.amountPaise || 0), 0);

    return {
      activeMembership: membershipData.currentMembership || null,
      scheduledMemberships: membershipData.scheduledMemberships || [],
      totalMemberships: (membershipData.history || []).length,
      totalSpentPaise,
      recentPayments: (paymentData.items || []).slice(0, 3),
    };
  },

  async submitContactForm(payload) {
    if (!payload.name || !payload.email || !payload.message) {
      throw new Error('Please fill in all required contact fields.');
    }
    return {
      message: 'Contact form submission is currently in preview mode.',
    };
  },
};
