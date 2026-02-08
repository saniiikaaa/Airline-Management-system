/**
 * Admin Layout
 * Layout for admin users
 */

import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useLogout, useAuth } from '../hooks/useCustom';
import './Layout.css';

const AdminLayout = () => {
  const navigate = useNavigate();
  const logout = useLogout();
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h2>EagleWing</h2>
          <button
            className="toggle-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
        </div>

        <nav className="admin-nav">
          <button
            className="nav-item"
            onClick={() => navigate('/admin/dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className="nav-item"
            onClick={() => navigate('/admin/flights')}
          >
            ✈️ Flights
          </button>
          <button
            className="nav-item"
            onClick={() => navigate('/admin/users')}
          >
            👥 Users
          </button>
        </nav>

        <div className="sidebar-footer">
          <p className="user-info">{user?.name}</p>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
