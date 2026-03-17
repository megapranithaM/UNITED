import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import productService from '../../services/productService';
import orderService from '../../services/orderService';

/**
 * Stock reports page - inventory overview with PDF download
 */
const StockReports = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await productService.getAll();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadStockReport = async () => {
    try {
      await orderService.downloadStockReport();
    } catch (err) {
      alert('Failed to download stock report');
    }
  };

  const handleDownloadOrderReport = async () => {
    try {
      await orderService.downloadOrderReport();
    } catch (err) {
      alert('Failed to download order report');
    }
  };

  if (loading) return <LoadingSpinner message="Loading stock data..." />;

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  const lowStockCount = products.filter((p) => p.stock < 10).length;

  return (
    <div>
      <h2>Stock Reports</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
        Inventory overview and downloadable reports
      </p>

      {/* Summary Cards */}
      <div className="stats-grid" style={{ marginBottom: '32px' }}>
        <div className="stat-card">
          <div className="stat-card-icon">📦</div>
          <div className="stat-card-value">{products.length}</div>
          <div className="stat-card-label">Products</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">🏗️</div>
          <div className="stat-card-value">{totalStock.toLocaleString()}</div>
          <div className="stat-card-label">Total Units</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">💰</div>
          <div className="stat-card-value">₹{totalValue.toLocaleString()}</div>
          <div className="stat-card-label">Inventory Value</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">⚠️</div>
          <div className="stat-card-value">{lowStockCount}</div>
          <div className="stat-card-label">Low Stock Items</div>
        </div>
      </div>

      {/* Report Downloads */}
      <div className="dashboard-section">
        <div className="dashboard-section-header">
          <h3>Download Reports</h3>
        </div>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={handleDownloadStockReport}>
            📋 Stock Report PDF
          </button>
          <button className="btn btn-secondary" onClick={handleDownloadOrderReport}>
            📄 Order Report PDF
          </button>
        </div>
      </div>

      {/* Stock Table */}
      <div className="dashboard-section">
        <div className="dashboard-section-header">
          <h3>Product Inventory</h3>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Inventory Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td style={{ fontWeight: '500' }}>{product.name}</td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{product.category}</td>
                  <td>₹{product.price.toLocaleString()}</td>
                  <td style={{
                    fontWeight: '600',
                    color: product.stock < 10 ? 'var(--danger)' : 'var(--text-primary)',
                  }}>
                    {product.stock}
                  </td>
                  <td>₹{(product.price * product.stock).toLocaleString()}</td>
                  <td>
                    <span className={`badge ${
                      product.stock === 0 ? 'badge-danger' :
                      product.stock < 10 ? 'badge-warning' : 'badge-success'
                    }`}>
                      {product.stock === 0 ? 'Out of Stock' :
                       product.stock < 10 ? 'Low Stock' : 'In Stock'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StockReports;
