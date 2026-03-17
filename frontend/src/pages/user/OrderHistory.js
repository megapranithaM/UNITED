import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import orderService from '../../services/orderService';
import { ORDER_STATUSES } from '../../utils/constants';

/**
 * User order history with invoice download capability
 */
const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderService.getMyOrders();
        setOrders(data);
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusBadge = (status) => {
    const map = {
      Pending: 'badge-warning',
      Processing: 'badge-info',
      Shipped: 'badge-info',
      Delivered: 'badge-success',
      Cancelled: 'badge-danger',
    };
    return map[status] || 'badge-info';
  };

  const handleDownloadInvoice = async (orderId) => {
    try {
      await orderService.downloadInvoice(orderId);
    } catch (err) {
      alert('Failed to download invoice');
    }
  };

  if (loading) return <LoadingSpinner message="Loading your orders..." />;

  return (
    <div>
      <h2>Order History</h2>
      <p>Track your orders and generate purchase reports</p>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📦</div>
          <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '8px' }}>No Orders Yet</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Your order history will appear here</p>
        </div>
      ) : (
        <div style={{ marginTop: '24px' }}>
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-card-header">
                <div>
                  <span className="order-id">Order #{order._id.slice(-8).toUpperCase()}</span>
                  <span className="order-date" style={{ marginLeft: '16px' }}>
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      year: 'numeric', month: 'short', day: 'numeric',
                    })}
                  </span>
                </div>
                <span className={`badge ${getStatusBadge(order.status)}`}>{order.status}</span>
              </div>

              <div className="order-items-list">
                {order.items.map((item, i) => (
                  <div key={i} className="order-item-row">
                    <span>{item.name}</span>
                    <span style={{ color: 'var(--text-muted)' }}>×{item.quantity}</span>
                    <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="order-card-footer">
                <span className="order-total">Total: ₹{order.totalAmount.toLocaleString()}</span>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleDownloadInvoice(order._id)}
                >
                  📄 Generate Report
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
