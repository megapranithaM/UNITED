import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../services/api';

/**
 * Admin user management - view all users, delete non-admin users
 */
const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId, userName) => {
    if (!window.confirm(`Are you sure you want to delete "${userName}"?`)) return;
    try {
      await api.delete(`/users/${userId}`);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete user');
    }
  };

  if (loading) return <LoadingSpinner message="Loading users..." />;

  return (
    <div>
      <h2>User Management</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
        {users.length} registered user{users.length !== 1 ? 's' : ''}
      </p>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Phone</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{
                      width: '32px',
                      height: '32px',
                      background: u.role === 'admin' 
                        ? 'linear-gradient(135deg, #ef5350, #d32f2f)' 
                        : 'var(--accent-gradient)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '700',
                      fontSize: '0.8rem',
                      color: u.role === 'admin' ? '#fff' : 'var(--text-dark)',
                    }}>
                      {u.name?.charAt(0).toUpperCase()}
                    </span>
                    {u.name}
                  </div>
                </td>
                <td>{u.email}</td>
                <td>
                  <span className={`badge ${u.role === 'admin' ? 'badge-danger' : 'badge-info'}`}>
                    {u.role}
                  </span>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{u.phone || '—'}</td>
                <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {new Date(u.createdAt).toLocaleDateString('en-IN')}
                </td>
                <td>
                  {u.role !== 'admin' && (
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(u._id, u.name)}
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;
