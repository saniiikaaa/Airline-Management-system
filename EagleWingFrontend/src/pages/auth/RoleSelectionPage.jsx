/**
 * Role Selection Page
 * Users choose between Admin and Customer login
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AuthPages.css';

const RoleSelectionPage = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    navigate(`/auth/login?role=${role}`);
  };

  return (
    <div className="auth-container">
      <div className="role-selection">
        <h1>EagleWing Airlines</h1>
        <p>Choose your account type to continue</p>

        <div className="role-options">
          <div className="role-card" onClick={() => handleRoleSelect('customer')}>
            <div className="role-icon">👤</div>
            <h2>Customer</h2>
            <p>Book flights and manage your reservations</p>
            <button className="role-btn">Continue as Customer</button>
          </div>

          <div className="role-card" onClick={() => handleRoleSelect('admin')}>
            <div className="role-icon">👨‍💼</div>
            <h2>Admin</h2>
            <p>Manage flights and bookings</p>
            <button className="role-btn">Continue as Admin</button>
          </div>
        </div>

        <p className="role-footer">
          First time here? <a href="#" onClick={() => navigate('/auth/register')}>Create an account</a>
        </p>
      </div>
    </div>
  );
};

export default RoleSelectionPage;
