/**
 * Main App Component
 * Routing and Redux setup
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import ErrorBoundary from './components/common/ErrorBoundary';

// Layouts
import CustomerLayout from './layouts/CustomerLayout';
import AdminLayout from './layouts/AdminLayout';

// Components
import ProtectedRoute from './components/common/ProtectedRoute';

// Auth Pages
import RoleSelectionPage from './pages/auth/RoleSelectionPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Customer Pages
import CustomerHomePage from './pages/customer/CustomerHomePage';
import SearchFlightsPage from './pages/customer/SearchFlightsPage';
import SeatSelectionPage from './pages/customer/SeatSelectionPage';
import PassengerDetailsPage from './pages/customer/PassengerDetailsPage';
import BookingConfirmationPage from './pages/customer/BookingConfirmationPage';
import MyBookingsPage from './pages/customer/MyBookingsPage';

// Admin Pages
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminFlightsPage from './pages/admin/AdminFlightsPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';

// Styles
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <ErrorBoundary>
          <Routes>
          {/* Auth Routes */}
          <Route path="/auth/role-selection" element={<RoleSelectionPage />} />
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/register" element={<RegisterPage />} />

          {/* Legacy routes for backward compatibility */}
          <Route path="/login" element={<RoleSelectionPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Root Route */}
          <Route path="/" element={<Navigate to="/auth/role-selection" replace />} />

          {/* Customer Routes */}
          <Route
            path="/customer/home"
            element={
              <ProtectedRoute>
                <CustomerLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<CustomerHomePage />} />
          </Route>

          <Route
            path="/search"
            element={
              <ProtectedRoute>
                <CustomerLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<SearchFlightsPage />} />
          </Route>

          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute>
                <CustomerLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<MyBookingsPage />} />
          </Route>

          {/* Booking Routes */}
          <Route
            path="/booking/seat-selection"
            element={
              <ProtectedRoute>
                <CustomerLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<SeatSelectionPage />} />
          </Route>

          <Route
            path="/booking/passenger-details"
            element={
              <ProtectedRoute>
                <CustomerLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<PassengerDetailsPage />} />
          </Route>

          <Route
            path="/booking/confirmation"
            element={
              <ProtectedRoute>
                <CustomerLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<BookingConfirmationPage />} />
          </Route>

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboardPage />} />
          </Route>

          <Route
            path="/admin/flights"
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminFlightsPage />} />
          </Route>

          <Route
            path="/admin/bookings"
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminBookingsPage />} />
          </Route>

          {/* 404 Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ErrorBoundary>
      </Router>
    </Provider>
  );
}

export default App;
