import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import UserProfile from './user/UserProfile';
import OrderHistory from './user/OrderHistory';
import '../styles/Dashboard.css';

/**
 * User dashboard with sidebar navigation for profile and order history
 */
const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('orders');
  const user = authService.getCurrentUser();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const tabs = [
    { id: 'orders', label: 'Order History', icon: '📦' },
    { id: 'profile', label: 'My Profile', icon: '👤' },
  ];

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <div style={{
            width: '48px',
            height: '48px',
            background: 'var(--accent-gradient)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '800',
            fontSize: '1.2rem',
            color: 'var(--text-dark)',
            marginBottom: '12px',
          }}>{user.name?.charAt(0).toUpperCase()}</div>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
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
            </button>
          ))}
        </nav>
      </aside>

      <main className="dashboard-content">
        {activeTab === 'orders' && <OrderHistory />}
        {activeTab === 'profile' && <UserProfile />}
      </main>
    </div>
  );
};

export default Dashboard;
