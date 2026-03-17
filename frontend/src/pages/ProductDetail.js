import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import productService from '../services/productService';
import authService from '../services/authService';
import '../styles/Products.css';

/**
 * Product detail page with full description, stock info, quantity selector, and add-to-cart
 */
const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const user = authService.getCurrentUser();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productService.getById(id);
        setProduct(data);
      } catch (err) {
        console.error('Failed to fetch product:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product && onAddToCart) {
      for (let i = 0; i < quantity; i++) {
        onAddToCart(product);
      }
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  if (loading) return <div className="page"><LoadingSpinner /></div>;
  if (!product) return (
    <div className="page">
      <div className="container" style={{ textAlign: 'center', paddingTop: '120px' }}>
        <h2>Product Not Found</h2>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: '20px' }}>
          Back to Products
        </Link>
      </div>
    </div>
  );

  const imageUrl = product.image && product.image !== '/uploads/default-product.png'
    ? `http://localhost:5000${product.image}`
    : null;

  return (
    <div className="page">
      <div className="container">
        <Link to="/products" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-secondary)',
          fontSize: '0.9rem',
          marginBottom: '32px',
        }}>
          ← Back to Products
        </Link>

        <div className="product-detail">
          <div className="product-detail-image">
            {imageUrl ? (
              <img src={imageUrl} alt={product.name} />
            ) : (
              <span className="placeholder-icon">🏭</span>
            )}
          </div>

          <div className="product-detail-info">
            <span className="category">{product.category}</span>
            <h1>{product.name}</h1>
            <div className="price">₹{product.price?.toLocaleString()}</div>
            <p className="description">{product.description}</p>

            <div className="stock-info">
              <span className={`stock-dot ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}></span>
              <span style={{ color: product.stock > 0 ? 'var(--success)' : 'var(--danger)' }}>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </span>
            </div>

            {product.stock > 0 && user && (
              <>
                <div className="quantity-selector">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                  <span className="quantity">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>+</button>
                </div>

                <div className="product-detail-actions">
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={handleAddToCart}
                    disabled={added}
                  >
                    {added ? '✓ Added to Cart!' : '🛒 Add to Cart'}
                  </button>
                </div>
              </>
            )}

            {!user && (
              <div style={{ marginTop: '20px' }}>
                <Link to="/login" className="btn btn-primary btn-lg">
                  Login to Purchase
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
