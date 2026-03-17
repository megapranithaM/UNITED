import React from 'react';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import '../styles/Dashboard.css';

/**
 * Cart page displaying all items with quantity controls and order summary
 */
const Cart = ({ cart, onUpdateQuantity, onRemoveFromCart }) => {
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-cart">
            <div className="icon">🛒</div>
            <h3>Your Cart is Empty</h3>
            <p>Add some industrial products to get started</p>
            <Link to="/products" className="btn btn-primary btn-lg">
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>Shopping Cart</h1>
          <p>{totalItems} item{totalItems !== 1 ? 's' : ''} in your cart</p>
        </div>

        <div className="cart-container">
          <div className="cart-items">
            {cart.map((item) => (
              <CartItem
                key={item.product}
                item={item}
                onUpdateQuantity={onUpdateQuantity}
                onRemove={onRemoveFromCart}
              />
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            {cart.map((item) => (
              <div key={item.product} className="cart-summary-row">
                <span>{item.name} × {item.quantity}</span>
                <span>₹{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
            <div className="cart-summary-row total">
              <span>Total</span>
              <span>₹{totalAmount.toLocaleString()}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary btn-lg">
              Proceed to Checkout
            </Link>
            <Link to="/products" className="btn btn-secondary" style={{ width: '100%', marginTop: '8px' }}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
