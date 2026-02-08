/**
 * Protected Route Component
 * Handles role-based route protection
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth, useIsAdmin } from '../../hooks/useCustom';
import Spinner from './Spinner';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, loading } = useAuth();
  const isAdmin = useIsAdmin();

  if (loading) {
    return <Spinner fullscreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/search" replace />;
  }

  return children;
};

export default ProtectedRoute;
