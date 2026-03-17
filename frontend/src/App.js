import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Dashboard from './pages/Dashboard';
import AdminLayout from './pages/admin/AdminLayout';
import './styles/App.css';

/**
 * Main Application Component
 * Manages cart state globally and passes it down to child components
 * Cart is persisted in localStorage
 */
function App() {
  // Initialize cart from localStorage
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('uf_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist cart to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('uf_cart', JSON.stringify(cart));
  }, [cart]);

  /**
   * Add a product to cart
   * If item exists, increment quantity; otherwise add new item
   */
  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product === product._id);
      if (existing) {
        return prev.map((item) =>
          item.product === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          product: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      ];
    });
  };

  /**
   * Update quantity for a cart item
   * Removes item if quantity drops to 0
   */
  const handleUpdateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product === productId ? { ...item, quantity } : item
      )
    );
  };

  /**
   * Remove an item from cart
   */
  const handleRemoveFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product !== productId));
  };

  /**
   * Clear entire cart (called after order placement)
   */
  const handleClearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <Navbar cartCount={cartCount} />

      <Routes>
        <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
        <Route path="/products" element={<Products onAddToCart={handleAddToCart} />} />
        <Route path="/products/:id" element={<ProductDetail onAddToCart={handleAddToCart} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveFromCart={handleRemoveFromCart}
            />
          }
        />
        <Route
          path="/checkout"
          element={<Checkout cart={cart} onClearCart={handleClearCart} />}
        />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<AdminLayout />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
