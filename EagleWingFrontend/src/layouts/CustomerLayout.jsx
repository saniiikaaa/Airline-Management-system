/**
 * Customer Layout
 * Layout for customer users
 */

import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/common/Header';
import './Layout.css';

const CustomerLayout = () => {
  return (
    <div className="layout">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>&copy; 2024 EagleWing Airlines. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default CustomerLayout;
