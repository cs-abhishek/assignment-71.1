import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart } from 'react-icons/fi';
import { withFormik } from 'formik';
import './Auth.css';

const Login = ({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, status }) => {
  return (
    <div className="auth-container">
      <div className="auth-form-wrapper">
        <div className="cart-icon-wrapper">
          <FiShoppingCart className="cart-icon" />
        </div>
        
        {status && status.message && (
          <div className={status.type === 'success' ? 'success-message' : 'error-message'} style={{ marginBottom: '20px', textAlign: 'center' }}>
            {status.message}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group username">
            <input
              type="text"
              name="username"
              placeholder="USERNAME"
              value={values.username}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`auth-input ${errors.username && touched.username ? 'error' : ''}`}
            />
            {errors.username && touched.username && (
              <div className="error-message">{errors.username}</div>
            )}
          </div>
          
          <div className="input-group password">
            <input
              type="password"
              name="password"
              placeholder="PASSWORD"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`auth-input ${errors.password && touched.password ? 'error' : ''}`}
            />
            {errors.password && touched.password && (
              <div className="error-message">{errors.password}</div>
            )}
          </div>
          
          <button type="submit" className="auth-button" disabled={isSubmitting}>
            {isSubmitting ? 'LOGGING IN...' : 'LOGIN'}
          </button>
          
          <Link to="/signup" className="auth-button signup-button" style={{ 
            textDecoration: 'none', 
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: '10px'
          }}>
            SIGN UP
          </Link>
          
          <Link to="/forgot-password" className="forgot-password-link">
            Forgot password?
          </Link>
        </form>
      </div>
    </div>
  );
};

// Validation function
const validate = (values) => {
  const errors = {};

  // Username validation
  if (!values.username) {
    errors.username = 'Username is required';
  } else if (values.username.length < 3) {
    errors.username = 'Username must be at least 3 characters';
  } else if (values.username.length > 50) {
    errors.username = 'Username must be less than 50 characters';
  } else if (!/^[a-zA-Z0-9_.-]+$/.test(values.username)) {
    errors.username = 'Username can only contain letters, numbers, dots, hyphens, and underscores';
  }

  // Password validation
  if (!values.password) {
    errors.password = 'Password is required';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  } else if (values.password.length > 100) {
    errors.password = 'Password must be less than 100 characters';
  }

  return errors;
};

// Enhanced Login component with withFormik HOC
const EnhancedLogin = withFormik({
  // Transform outer props into form values
  mapPropsToValues: () => ({
    username: '',
    password: ''
  }),

  // Add a custom validation function (this can be async too!)
  validate: validate,

  // Submission handler
  handleSubmit: (values, { props, setSubmitting, setStatus, setFieldError }) => {
    console.log('Login attempt:', values);
    
    // Clear any previous status messages
    setStatus(null);
    
    // Simulate API call
    setTimeout(() => {
      // Here you would typically make an API call to authenticate
      console.log('Logging in user:', values.username);
      
      // Simulate different scenarios for demo
      if (values.username === 'demo' && values.password === 'password') {
        setStatus({ type: 'success', message: 'Login successful! Welcome back!' });
        // In a real app, you might redirect or update auth context here
      } else if (values.username === 'admin') {
        setFieldError('username', 'This username is reserved');
        setStatus({ type: 'error', message: 'Login failed. Please check your credentials.' });
      } else {
        // For demo purposes, simulate success for any other valid input
        setStatus({ type: 'success', message: 'Login successful! Welcome!' });
        // In real implementation:
        // - Make API call to your authentication endpoint
        // - Handle different response scenarios (success, invalid credentials, server error)
        // - Update authentication state
        // - Redirect user to appropriate page
      }
      
      setSubmitting(false);
    }, 1500); // Simulate network delay
  },

  // Display name for debugging
  displayName: 'LoginForm',
})(Login);

export default EnhancedLogin;
