import api from './api';

export const paymentService = {
  async createOrder({ planId, idempotencyKey }) {
    const res = await api.post('/payments/orders', { planId, idempotencyKey });
    return res.data;
  },

  async verifyPayment({ razorpay_order_id, razorpay_payment_id, razorpay_signature }) {
    const res = await api.post('/payments/verify', {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    });
    return res.data;
  },

  async getOrderStatus(orderId) {
    const res = await api.get(`/payments/orders/${encodeURIComponent(orderId)}/status`);
    return res.data;
  },

  async getMyPayments({ page = 1, limit = 10, status = 'all' } = {}) {
    const res = await api.get('/payments/history', {
      params: { page, limit, status },
    });
    return res.data;
  },
};
