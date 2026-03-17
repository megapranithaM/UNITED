import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import orderService from '../services/orderService';
import '../styles/Dashboard.css';

/**
 * Checkout page with shipping address form and order placement
 */
const Checkout = ({ cart, onClearCart }) => {
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (cart.length === 0) {
      setError('Your cart is empty');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        items: cart.map((item) => ({
          product: item.product,
          quantity: item.quantity,
        })),
        shippingAddress: { address, city, state, pincode },
        paymentMethod,
      };

      await orderService.create(orderData);
      onClearCart();
      navigate('/dashboard');
      alert('Order placed successfully! 🎉');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>Checkout</h1>
          <p>Complete your order by entering shipping details</p>
        </div>

        <div className="checkout-container">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Shipping Address</h2>

            {error && <div className="alert alert-error">{error}</div>}

            <div className="form-group">
              <label htmlFor="address">Street Address</label>
              <input
                id="address"
                type="text"
                className="form-control"
                placeholder="Enter your street address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  type="text"
                  className="form-control"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="state">State</label>
                <input
                  id="state"
                  type="text"
                  className="form-control"
                  placeholder="State"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="pincode">PIN Code</label>
                <input
                  id="pincode"
                  type="text"
                  className="form-control"
                  placeholder="PIN Code"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="payment">Payment Method</label>
                <div 
                  className="form-control" 
                  style={{ 
                    background: 'rgba(255,255,255,0.05)', 
                    display: 'flex', 
                    alignItems: 'center',
                    cursor: 'not-allowed',
                    color: 'var(--accent)',
                    fontWeight: '600'
                  }}
                >
                  🚚 Cash on Delivery (COD)
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: '16px' }}
              disabled={loading}
            >
              {loading ? 'Placing Order...' : `Place Order — ₹${totalAmount.toLocaleString()}`}
            </button>
          </form>

          <div className="checkout-summary">
            <h3>Order Summary</h3>
            {cart.map((item) => (
              <div key={item.product} className="cart-summary-row">
                <span style={{ flex: 1 }}>{item.name}</span>
                <span style={{ color: 'var(--text-muted)', margin: '0 8px' }}>×{item.quantity}</span>
                <span>₹{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
            <div className="cart-summary-row total">
              <span>Total</span>
              <span>₹{totalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
