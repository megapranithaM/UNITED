import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import productService from '../services/productService';
import { CATEGORIES } from '../utils/constants';
import '../styles/Dashboard.css';

/**
 * Admin product management - full CRUD with image upload
 */
const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Steel & Pipes');
  const [stock, setStock] = useState('');
  const [featured, setFeatured] = useState(false);
  const [image, setImage] = useState(null);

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

  const resetForm = () => {
    setName('');
    setDescription('');
    setPrice('');
    setCategory('Steel & Pipes');
    setStock('');
    setFeatured(false);
    setImage(null);
    setEditId(null);
    setError('');
    setSuccess('');
  };

  const handleEdit = (product) => {
    setEditId(product._id);
    setName(product.name);
    setDescription(product.description);
    setPrice(product.price.toString());
    setCategory(product.category);
    setStock(product.stock.toString());
    setFeatured(product.featured);
    setShowForm(true);
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('category', category);
    formData.append('stock', stock);
    formData.append('featured', featured);
    if (image) formData.append('image', image);

    try {
      if (editId) {
        await productService.update(editId, formData);
        setSuccess('Product updated successfully!');
      } else {
        await productService.create(formData);
        setSuccess('Product created successfully!');
      }
      fetchProducts();
      resetForm();
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id, productName) => {
    if (!window.confirm(`Delete "${productName}"? This action cannot be undone.`)) return;
    try {
      await productService.delete(id);
      fetchProducts();
      setSuccess('Product deleted');
    } catch (err) {
      setError('Failed to delete product');
    }
  };

  if (loading) return <LoadingSpinner message="Loading products..." />;

  // Filter categories (remove 'All')
  const formCategories = CATEGORIES.filter((c) => c !== 'All');

  return (
    <div>
      <div className="dashboard-section-header">
        <h2>Product Management</h2>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => { resetForm(); setShowForm(!showForm); }}
        >
          {showForm ? '✕ Cancel' : '+ Add Product'}
        </button>
      </div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
        {products.length} product{products.length !== 1 ? 's' : ''} in catalog
      </p>

      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {/* Add/Edit Form */}
      {showForm && (
        <div className="admin-form">
          <h3>{editId ? '✏️ Edit Product' : '➕ Add New Product'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Product Name *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g., Industrial Steel Pipes"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Category *</label>
                <select
                  className="form-control"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                >
                  {formCategories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                className="form-control"
                placeholder="Detailed product description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="3"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Price (₹) *</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  min="0"
                  required
                />
              </div>
              <div className="form-group">
                <label>Stock Quantity *</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Available units"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  min="0"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Product Image</label>
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files[0])}
                  style={{ padding: '10px' }}
                />
              </div>
              <div className="form-group">
                <label>&nbsp;</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 0' }}>
                  <input
                    type="checkbox"
                    id="featured"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--accent)' }}
                  />
                  <label htmlFor="featured" style={{ margin: 0, cursor: 'pointer' }}>
                    Mark as Featured Product
                  </label>
                </div>
              </div>
            </div>

            <div className="admin-form-actions">
              <button type="submit" className="btn btn-primary">
                {editId ? 'Update Product' : 'Create Product'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => { resetForm(); setShowForm(false); }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Products Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-surface)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}>
                    {product.image && product.image !== '/uploads/default-product.png' ? (
                      <img
                        src={`http://localhost:5000${product.image}`}
                        alt={product.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <span style={{ fontSize: '1.2rem' }}>🏭</span>
                    )}
                  </div>
                </td>
                <td style={{ fontWeight: '500' }}>{product.name}</td>
                <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{product.category}</td>
                <td style={{ fontWeight: '600' }}>₹{product.price.toLocaleString()}</td>
                <td style={{
                  fontWeight: '600',
                  color: product.stock < 10 ? 'var(--danger)' : 'var(--text-primary)',
                }}>
                  {product.stock}
                </td>
                <td>{product.featured ? '⭐' : '—'}</td>
                <td>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(product)}>
                      ✏️ Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(product._id, product.name)}>
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;
