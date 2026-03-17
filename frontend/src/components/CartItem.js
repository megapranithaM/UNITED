import React from 'react';
import '../styles/Dashboard.css';

/**
 * Cart item component displayed in the cart page
 * Shows product details with quantity controls and remove button
 */
const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const imageUrl = item.image && item.image !== '/uploads/default-product.png'
    ? `http://localhost:5000${item.image}`
    : null;

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        {imageUrl ? (
          <img src={imageUrl} alt={item.name} />
        ) : (
          <span style={{ fontSize: '2rem' }}>🏭</span>
        )}
      </div>

      <div className="cart-item-info">
        <h4>{item.name}</h4>
        <p className="price">₹{item.price?.toLocaleString()}</p>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Subtotal: ₹{(item.price * item.quantity).toLocaleString()}
        </p>
      </div>

      <div className="cart-item-actions">
        <div className="quantity-selector" style={{ marginBottom: 0 }}>
          <button onClick={() => onUpdateQuantity(item.product, item.quantity - 1)}>−</button>
          <span className="quantity">{item.quantity}</span>
          <button onClick={() => onUpdateQuantity(item.product, item.quantity + 1)}>+</button>
        </div>
        <button className="remove-btn" onClick={() => onRemove(item.product)}>
          ✕ Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
