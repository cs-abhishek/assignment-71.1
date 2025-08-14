import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import { CartProvider } from './CartContext.jsx';
import Layout from './Layout.jsx';
import ProductList from './ProductList.jsx';
import ProductDetailPage from './ProductDetailPage.jsx';
import CartPage from './CartPage.jsx';
import Login from './Login.jsx';
import SignUp from './SignUp.jsx';
import ForgotPassword from './ForgotPassword.jsx';

const App = () => {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<ProductList />} />
            <Route path="product/:id" element={<ProductDetailPage />} />
            <Route path="cart" element={<CartPage />} />
          </Route>
          {/* Authentication routes without Layout */}
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<SignUp />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
        </Routes>
      </Router>
    </CartProvider>
  );
};

export default App;
