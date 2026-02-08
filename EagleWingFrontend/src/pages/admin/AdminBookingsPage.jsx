/**
 * Admin Bookings Page
 * View all bookings
 */

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllBookingsRequest } from '../../redux/slices/bookingSlice';
import { formatDateTime, formatCurrency } from '../../utils/helpers';
import './AdminPages.css';

const AdminBookingsPage = () => {
  const dispatch = useDispatch();
  const { bookings, loading } = useSelector((state) => state.bookings);
  const flights = useSelector((state) => state.flights.flights);

  useEffect(() => {
    dispatch(fetchAllBookingsRequest());
  }, [dispatch]);

  const getFlightNumber = (flightId) => {
    // Handle both direct flightId and populated flight object
    const actualFlightId = typeof flightId === 'object' ? flightId?._id : flightId;
    const flight = flights.find((f) => f._id === actualFlightId);
    return flight?.flightNumber || 'N/A';
  };

  return (
    <div className="admin-bookings">
      <h1>All Bookings</h1>

      <div className="bookings-stats">
        <div className="stat-item">
          <span className="stat-label">Total Bookings:</span>
          <span className="stat-value">{bookings.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Confirmed:</span>
          <span className="stat-value">
            {bookings.filter((b) => b.status === 'BOOKED').length}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Cancelled:</span>
          <span className="stat-value">
            {bookings.filter((b) => b.status === 'CANCELLED').length}
          </span>
        </div>
      </div>

      <div className="bookings-table-container">
        {loading ? (
          <p>Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p>No bookings found</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Customer Name</th>
                <th>Customer Email</th>
                <th>Flight</th>
                <th>Seats</th>
                <th>Passengers</th>
                <th>Price</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Booked Date</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td title={booking._id}>{booking._id.slice(-8)}</td>
                  <td>{booking.user?.name || 'N/A'}</td>
                  <td>{booking.user?.email || 'N/A'}</td>
                  <td>{getFlightNumber(booking.flight?._id || booking.flight)}</td>
                  <td>{booking.seatNumber}</td>
                  <td>{booking.passengers?.length || 0}</td>
                  <td>{formatCurrency(booking.totalPrice)}</td>
                  <td>
                    <span className={`payment-status payment-${booking.paymentStatus}`}>
                      {booking.paymentStatus}
                    </span>
                  </td>
                  <td>
                    <span className={`status status-${booking.status}`}>{booking.status}</span>
                  </td>
                  <td>{formatDateTime(booking.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminBookingsPage;
