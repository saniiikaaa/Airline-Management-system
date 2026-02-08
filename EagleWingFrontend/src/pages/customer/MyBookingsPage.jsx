/**
 * My Bookings Page
 * Customer dashboard showing their bookings
 */

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserBookingsRequest, cancelBookingRequest } from '../../redux/slices/bookingSlice';
import { formatDateTime, formatCurrency, isFlightPast } from '../../utils/helpers';
import Swal from 'sweetalert2';
import './CustomerPages.css';

const MyBookingsPage = () => {
  const dispatch = useDispatch();
  const { userBookings, loading } = useSelector((state) => state.bookings);
  const flights = useSelector((state) => state.flights.flights);

  useEffect(() => {
    dispatch(fetchUserBookingsRequest());
  }, [dispatch]);

  const getFlightDetails = (flightId) => {
    return flights.find((f) => f._id === flightId);
  };

  const handleCancelBooking = (bookingId, flightId) => {
    const flight = getFlightDetails(flightId);
    
    if (isFlightPast(flight?.departureTime)) {
      Swal.fire('Error', 'Cannot cancel a past flight', 'error');
      return;
    }

    Swal.fire({
      title: 'Cancel Booking?',
      text: 'Are you sure you want to cancel this booking?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Cancel It',
      cancelButtonText: 'No, Keep It',
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(cancelBookingRequest(bookingId));
        Swal.fire('Cancelled!', 'Your booking has been cancelled.', 'success');
      }
    });
  };

  // Ensure userBookings is an array
  const bookingsArray = Array.isArray(userBookings) ? userBookings : [];
  const upcomingBookings = bookingsArray.filter(
    (b) => !isFlightPast(getFlightDetails(b.flight)?.departureTime)
  );
  const pastBookings = bookingsArray.filter(
    (b) => isFlightPast(getFlightDetails(b.flight)?.departureTime)
  );

  return (
    <div className="my-bookings-page">
      <div className="page-header">
        <h1>My Bookings</h1>
        <p>View and manage your flight bookings</p>
      </div>

      {loading ? (
        <div className="loading">Loading your bookings...</div>
      ) : userBookings.length === 0 ? (
        <div className="no-bookings">
          <p>You haven't booked any flights yet</p>
          <button onClick={() => (window.location.href = '/search')} className="btn-primary">
            Search & Book Flights
          </button>
        </div>
      ) : (
        <>
          {upcomingBookings.length > 0 && (
            <div className="bookings-section">
              <h2>Upcoming Flights</h2>
              <div className="bookings-grid">
                {upcomingBookings.map((booking) => {
                  const flight = getFlightDetails(booking.flight);
                  return (
                    <div key={booking._id} className="booking-card">
                      <div className="booking-header">
                        <h3>{flight?.airline}</h3>
                        <span className={`status status-${booking.status}`}>
                          {booking.status}
                        </span>
                      </div>

                      <div className="booking-details">
                        <div className="detail-item">
                          <span className="label">Flight:</span>
                          <span className="value">{flight?.flightNumber}</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Route:</span>
                          <span className="value">
                            {flight?.source} → {flight?.destination}
                          </span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Departure:</span>
                          <span className="value">{formatDateTime(flight?.departureTime)}</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Seats:</span>
                          <span className="value">{booking.seatNumber}</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Price:</span>
                          <span className="value price">{formatCurrency(booking.totalPrice)}</span>
                        </div>
                      </div>

                      {booking.status === 'BOOKED' && (
                        <button
                          onClick={() => handleCancelBooking(booking._id, booking.flight)}
                          className="btn-cancel"
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {pastBookings.length > 0 && (
            <div className="bookings-section">
              <h2>Past Bookings</h2>
              <div className="bookings-grid">
                {pastBookings.map((booking) => {
                  const flight = getFlightDetails(booking.flight);
                  return (
                    <div key={booking._id} className="booking-card past">
                      <div className="booking-header">
                        <h3>{flight?.airline}</h3>
                        <span className="status-completed">COMPLETED</span>
                      </div>

                      <div className="booking-details">
                        <div className="detail-item">
                          <span className="label">Flight:</span>
                          <span className="value">{flight?.flightNumber}</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Route:</span>
                          <span className="value">
                            {flight?.source} → {flight?.destination}
                          </span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Date:</span>
                          <span className="value">{formatDateTime(flight?.departureTime)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MyBookingsPage;
