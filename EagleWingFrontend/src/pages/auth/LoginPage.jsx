/**
 * Login Page
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginRequest, clearError } from '../../redux/slices/authSlice';
import { isValidEmail } from '../../utils/helpers';
import Swal from 'sweetalert2';
import './AuthPages.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { loading, error, isAuthenticated, user } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const role = searchParams.get('role') || 'customer';

  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/customer/home');
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    dispatch(clearError());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.email || !formData.password) {
      Swal.fire('Error', 'Please fill all fields', 'error');
      return;
    }

    if (!isValidEmail(formData.email)) {
      Swal.fire('Error', 'Please enter a valid email', 'error');
      return;
    }

    dispatch(loginRequest({ ...formData, role }));
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>{role === 'admin' ? 'Admin Login' : 'Customer Login'}</h1>
        <p>Login to your EagleWing Airlines account</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              disabled={loading}
            />
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="auth-link">
          Don't have an account? <a onClick={() => navigate('/auth/register?role=' + role)}>Register here</a>
        </p>

        <p className="auth-link">
          <a onClick={() => navigate('/auth/role-selection')}>Choose different account type</a>
        </p>

        <div className="demo-credentials">
          <p className="demo-title">Demo Credentials:</p>
          {role === 'admin' ? (
            <p><strong>Admin:</strong> admin@eaglewing.com / password</p>
          ) : (
            <p><strong>Customer:</strong> user@eaglewing.com / password</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
