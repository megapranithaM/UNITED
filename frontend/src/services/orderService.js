import api from './api';

/**
 * Order service: handles order creation, fetching, and admin operations
 */
const orderService = {
  create: async (orderData) => {
    const { data } = await api.post('/orders', orderData);
    return data;
  },

  getMyOrders: async () => {
    const { data } = await api.get('/orders/myorders');
    return data;
  },

  getAllOrders: async () => {
    const { data } = await api.get('/orders');
    return data;
  },

  updateStatus: async (id, status) => {
    const { data } = await api.put(`/orders/${id}`, { status });
    return data;
  },

  getNotifications: async () => {
    const { data } = await api.get('/orders/notifications');
    return data;
  },

  markNotificationsRead: async () => {
    const { data } = await api.put('/orders/notifications/read');
    return data;
  },

  getDashboardStats: async () => {
    const { data } = await api.get('/orders/stats');
    return data;
  },

  downloadInvoice: async (orderId) => {
    const response = await api.get(`/orders/${orderId}/invoice`, {
      responseType: 'blob',
    });
    const blob = new Blob([response.data], { type: 'application/pdf' });
    const fileURL = window.URL.createObjectURL(blob);
    let alink = document.createElement('a');
    alink.href = fileURL;
    alink.download = `report-${orderId}.pdf`;
    alink.click();
    setTimeout(() => {
      window.URL.revokeObjectURL(fileURL);
    }, 10000);
  },

  downloadStockReport: async () => {
    const response = await api.get('/users/reports/stock', {
      responseType: 'blob',
    });
    const blob = new Blob([response.data], { type: 'application/pdf' });
    const fileURL = window.URL.createObjectURL(blob);
    let alink = document.createElement('a');
    alink.href = fileURL;
    alink.download = 'stock-report.pdf';
    alink.click();
    setTimeout(() => {
      window.URL.revokeObjectURL(fileURL);
    }, 10000);
  },

  downloadOrderReport: async () => {
    const response = await api.get('/users/reports/orders', {
      responseType: 'blob',
    });
    const blob = new Blob([response.data], { type: 'application/pdf' });
    const fileURL = window.URL.createObjectURL(blob);
    let alink = document.createElement('a');
    alink.href = fileURL;
    alink.download = 'order-report.pdf';
    alink.click();
    setTimeout(() => {
      window.URL.revokeObjectURL(fileURL);
    }, 10000);
  },
};

export default orderService;
