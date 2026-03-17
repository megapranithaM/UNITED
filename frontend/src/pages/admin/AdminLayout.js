import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import orderService from '../../services/orderService';
import AdminProducts from '../AdminProducts';
import OrderManagement from './OrderManagement';
import UserManagement from './UserManagement';
import StockReports from './StockReports';
import '../../styles/Dashboard.css';

/**
 * Admin dashboard layout with sidebar navigation and stats overview
 */
const AdminLayout = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({ totalUsers: 0, totalOrders: 0, totalProducts: 0, totalRevenue: 0 });
  const [notifications, setNotifications] = useState({ count: 0, orders: [] });
  const user = authService.getCurrentUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }
    fetchStats();
    fetchNotifications();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await orderService.getDashboardStats();
      setStats(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchNotifications = async () => {
    try {
      const data = await orderService.getNotifications();
      setNotifications(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkRead = async () => {
    try {
      await orderService.markNotificationsRead();
      setNotifications({ count: 0, orders: [] });
    } catch (err) {
      console.error(err);
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'products', label: 'Products', icon: '📦' },
    { id: 'orders', label: 'Orders', icon: '🛒' },
    { id: 'users', label: 'Users', icon: '👥' },
    { id: 'reports', label: 'Stock Reports', icon: '📋' },
  ];

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <div style={{
            width: '48px',
            height: '48px',
            background: 'linear-gradient(135deg, #ef5350, #d32f2f)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '800',
            fontSize: '1.2rem',
            color: '#fff',
            marginBottom: '12px',
          }}>⚙️</div>
          <h3>Admin Panel</h3>
          <p>{user?.email}</p>
        </div>

        <nav className="sidebar-nav">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`sidebar-nav-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="nav-icon">{tab.icon}</span>
              {tab.label}
              {tab.id === 'orders' && notifications.count > 0 && (
                <span style={{
                  marginLeft: 'auto',
                  background: 'var(--danger)',
                  color: '#fff',
                  fontSize: '0.7rem',
                  fontWeight: '700',
                  padding: '2px 8px',
                  borderRadius: '50px',
                }}>
                  {notifications.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </aside>

      <main className="dashboard-content">
        {/* Notification Banner */}
        {notifications.count > 0 && (
          <div className="notification-banner">
            <span className="text">
              🔔 {notifications.count} new order{notifications.count > 1 ? 's' : ''} received!
            </span>
            <button className="btn btn-sm btn-primary" onClick={handleMarkRead}>
              Mark as Read
            </button>
          </div>
        )}

        {/* Dashboard Overview */}
        {activeTab === 'dashboard' && (
          <div>
            <h2>Dashboard Overview</h2>
            <p>Welcome back, Admin. Here's what's happening.</p>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-card-icon">👥</div>
                <div className="stat-card-value">{stats.totalUsers}</div>
                <div className="stat-card-label">Total Users</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-icon">🛒</div>
                <div className="stat-card-value">{stats.totalOrders}</div>
                <div className="stat-card-label">Total Orders</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-icon">📦</div>
                <div className="stat-card-value">{stats.totalProducts}</div>
                <div className="stat-card-label">Total Products</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-icon">💰</div>
                <div className="stat-card-value">₹{stats.totalRevenue?.toLocaleString()}</div>
                <div className="stat-card-label">Total Revenue</div>
              </div>
            </div>

            {/* Recent new orders */}
            {notifications.orders.length > 0 && (
              <div className="dashboard-section">
                <div className="dashboard-section-header">
                  <h3>🔔 New Orders</h3>
                </div>
                {notifications.orders.map((order) => (
                  <div key={order._id} className="order-card">
                    <div className="order-card-header">
                      <span className="order-id">#{order._id.slice(-8).toUpperCase()}</span>
                      <span className="badge badge-warning">New</span>
                    </div>
                    <div className="order-items-list">
                      {order.items.map((item, i) => (
                        <div key={i} className="order-item-row">
                          <span>{item.name} × {item.quantity}</span>
                          <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                    <div className="order-card-footer">
                      <span className="order-total">₹{order.totalAmount.toLocaleString()}</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                        {new Date(order.createdAt).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'products' && <AdminProducts />}
        {activeTab === 'orders' && <OrderManagement />}
        {activeTab === 'users' && <UserManagement />}
        {activeTab === 'reports' && <StockReports />}
      </main>
    </div>
  );
};

export default AdminLayout;
