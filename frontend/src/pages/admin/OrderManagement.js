import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import orderService from '../../services/orderService';
import { ORDER_STATUSES } from '../../utils/constants';

/**
 * Admin order management page - view all orders, update status
 */
const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await orderService.getAllOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await orderService.updateStatus(orderId, newStatus);
      fetchOrders();
    } catch (err) {
      alert('Failed to update order status');
    }
  };

  const handleDownloadReport = async () => {
    try {
      await orderService.downloadOrderReport();
    } catch (err) {
      alert('Failed to download report');
    }
  };

  if (loading) return <LoadingSpinner message="Loading orders..." />;

  return (
    <div>
      <div className="dashboard-section-header">
        <h2>Order Management</h2>
        <button className="btn btn-primary btn-sm" onClick={handleDownloadReport}>
          📄 Download Report
        </button>
      </div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
        Manage all customer orders • {orders.length} total orders
      </p>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px' }}>
          <p style={{ color: 'var(--text-muted)' }}>No orders yet</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Products</th>
                <th>Total</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td style={{ fontWeight: '600', color: 'var(--accent)' }}>
                    #{order._id.slice(-8).toUpperCase()}
                  </td>
                  <td>
                    <div>{order.user?.name || 'N/A'}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {order.user?.email}
                    </div>
                  </td>
                  <td>
                    {order.items.map((item, i) => (
                      <div key={i} style={{ fontSize: '0.82rem' }}>
                        {item.name} ×{item.quantity} @ ₹{item.price}
                      </div>
                    ))}
                  </td>
                  <td style={{ fontWeight: '600' }}>₹{order.totalAmount.toLocaleString()}</td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {new Date(order.createdAt).toLocaleDateString('en-IN')}
                  </td>
                  <td>
                    <span className={`badge ${
                      order.status === 'Delivered' ? 'badge-success' :
                      order.status === 'Cancelled' ? 'badge-danger' :
                      order.status === 'Shipped' ? 'badge-info' : 'badge-warning'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <select
                      className="form-control"
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      style={{ padding: '6px 10px', fontSize: '0.8rem', minWidth: '130px' }}
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;
