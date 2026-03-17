import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Products.css';

/**
 * Reusable product card component displayed in the products grid
 * Shows image, name, price, description, and action buttons
 */
const ProductCard = ({ product, onAddToCart }) => {
  const imageUrl = product.image && product.image !== '/uploads/default-product.png'
    ? `http://localhost:5000${product.image}`
    : null;

  return (
    <div className="product-card">
      <div className="product-card-image">
        {imageUrl ? (
          <img src={imageUrl} alt={product.name} />
        ) : (
          <span className="placeholder-icon">🏭</span>
        )}
        {product.featured && <span className="product-card-badge">Featured</span>}
      </div>

      <div className="product-card-body">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-desc">{product.description}</p>

        <div className="product-card-footer">
          <div className="product-card-price">
            ₹{product.price?.toLocaleString()}
            <span> /unit</span>
          </div>
          <div className="product-card-actions">
            <Link to={`/products/${product._id}`} className="btn btn-secondary btn-sm">
              View
            </Link>
            {onAddToCart && (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onAddToCart(product)}
                disabled={product.stock === 0}
              >
                {product.stock === 0 ? 'Out of Stock' : '+ Cart'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
