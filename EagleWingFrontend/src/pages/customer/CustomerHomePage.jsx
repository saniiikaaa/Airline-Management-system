/**
 * Customer Home Page
 * Dashboard for customers showing their bookings and statistics
 */

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserBookingsRequest } from '../../redux/slices/bookingSlice';
import { fetchFlightsRequest } from '../../redux/slices/flightSlice';
import { formatCurrency, formatDateTime } from '../../utils/helpers';
import './CustomerPages.css';
import Charts from '../../components/common/Charts';

const CustomerHomePage = () => {
  const dispatch = useDispatch();
  const { userBookings, loading } = useSelector((state) => state.bookings);
  const { flights } = useSelector((state) => state.flights);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchUserBookingsRequest());
    dispatch(fetchFlightsRequest());
  }, [dispatch]);

  // Calculate statistics
  const bookingsArray = Array.isArray(userBookings) ? userBookings : [];
  const totalBookings = bookingsArray.length;
  const totalSpent = bookingsArray.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
  const upcomingBookings = bookingsArray.filter(
    (b) => new Date(b.flight?.departureTime) > new Date()
  );
  const completedBookings = bookingsArray.filter(
    (b) => new Date(b.flight?.departureTime) <= new Date()
  );

  // Get most booked routes
  const routeBookings = {};
  bookingsArray.forEach((booking) => {
    const flight = flights.find((f) => f._id === booking.flight);
    if (flight) {
      const route = `${flight.from} - ${flight.to}`;
      routeBookings[route] = (routeBookings[route] || 0) + 1;
    }
  });

  const topRoutes = Object.entries(routeBookings)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  if (loading) {
    return <div className="page-header"><p>Loading...</p></div>;
  }

  return (
    <div className="customer-home-page">
      <div className="page-header">
        <h1>Welcome back, {user?.name || 'Traveler'}! ✈️</h1>
        <p>Your flight statistics and bookings overview</p>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total Bookings</h3>
            <p className="stat-value">{totalBookings}</p>
            <small>flights booked</small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Spent</h3>
            <p className="stat-value">{formatCurrency(totalSpent)}</p>
            <small>on bookings</small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🛫</div>
          <div className="stat-content">
            <h3>Upcoming Flights</h3>
            <p className="stat-value">{upcomingBookings.length}</p>
            <small>flights ahead</small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Completed Flights</h3>
            <p className="stat-value">{completedBookings.length}</p>
            <small>flights completed</small>
          </div>
        </div>
      </div>

      {/* Charts Section (visual charts) */}
      <div className="charts-section">
        <Charts
          totalBookings={totalBookings}
          upcoming={upcomingBookings.length}
          completed={completedBookings.length}
          topRoutes={topRoutes}
        />
      </div>

      {/* Recent Bookings */}
      {bookingsArray.length > 0 && (
        <div className="recent-bookings">
          <h2>Recent Bookings</h2>
          <div className="bookings-list">
            {bookingsArray.slice(0, 3).map((booking) => {
              const flight = flights.find((f) => f._id === booking.flight);
              if (!flight) return null;
              return (
                <div key={booking._id} className="booking-item">
                  <div className="booking-route">
                    <h4>{flight.from} ✈️ {flight.to}</h4>
                    <p className="booking-date">{formatDateTime(flight.departureTime)}</p>
                  </div>
                  <div className="booking-details-inline">
                    <span className="seats">Seats: {booking.seats?.join(', ')}</span>
                    <span className="price">{formatCurrency(booking.totalPrice)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {bookingsArray.length === 0 && (
        <div className="empty-state">
          <h3>No bookings yet</h3>
          <p>Start your journey with EagleWing Airlines</p>
        </div>
      )}
    </div>
  );
};

export default CustomerHomePage;
