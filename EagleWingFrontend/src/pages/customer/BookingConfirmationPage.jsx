/**
 * Booking Confirmation Page
 * Step 4 of booking: Review and confirm booking
 */

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  createBookingRequest,
  resetBookingFlow,
  fetchUserBookingsRequest,
} from '../../redux/slices/bookingSlice';
import { formatCurrency, formatDateTime } from '../../utils/helpers';
import Swal from 'sweetalert2';
import './CustomerPages.css';

const BookingConfirmationPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedFlight, selectedSeats = [], passengerDetails = [], loading, bookingConfirmation, error } =
    useSelector((state) => state.bookings || {});
  const { user } = useSelector((state) => state.auth);
  // Handle error alerts (always declare hooks in the same order)
  React.useEffect(() => {
    if (error) {
      Swal.fire({
        title: 'Booking Failed',
        text: error || 'Unable to confirm booking. Please try again.',
        icon: 'error',
        confirmButtonText: 'Try Again',
      });
    }
  }, [error]);

  // Handle success and navigation
  React.useEffect(() => {
    if (bookingConfirmation && bookingConfirmation._id) {
      Swal.fire({
        title: 'Booking Confirmed!',
        html: `<p>Your booking has been confirmed.</p><p>Booking ID: <strong>${bookingConfirmation._id}</strong></p>`,
        icon: 'success',
        confirmButtonText: 'View My Bookings',
      }).then(() => {
        dispatch(resetBookingFlow());
        // Refresh bookings list before navigating
        dispatch(fetchUserBookingsRequest());
        navigate('/my-bookings');
      });
    }
  }, [bookingConfirmation, dispatch, navigate]);

  // Prevent admins from accessing booking confirmation (render guard below hooks)
  if (user?.role === 'admin') {
    return (
      <div className="booking-error">
        <p>Admins cannot create bookings. Please use customer account.</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Go Home
        </button>
      </div>
    );
  }

  if (!selectedFlight || !(passengerDetails?.length)) {
    return (
      <div className="booking-error">
        <p>Invalid booking. Please start over.</p>
        <button onClick={() => navigate('/search')} className="btn-primary">
          Start New Booking
        </button>
      </div>
    );
  }

  const totalPrice = selectedFlight.price * selectedSeats.length;

  const handleConfirmBooking = async () => {
    // Validate before submitting
    if (!selectedFlight._id || !selectedSeats.length || !passengerDetails.length) {
      Swal.fire('Error', 'Invalid booking data. Please go back and try again.', 'error');
      return;
    }

    const bookingData = {
      flight: selectedFlight._id,
      seatNumber: selectedSeats.join(','),
      passengers: passengerDetails.map(({ ...rest }) => rest),
      totalPrice: totalPrice,
    };

    console.log('Booking Data:', bookingData);
    dispatch(createBookingRequest(bookingData));
  };

  return (
    <div className="booking-confirmation-page">
      <div className="page-header">
        <h1>Review Your Booking</h1>
        <p>Please review all details before confirming</p>
      </div>

      <div className="confirmation-container">
        <div className="confirmation-card">
          <h2>Flight Details</h2>
          <div className="details-grid">
            <div className="detail">
              <span className="label">Flight Number:</span>
              <span className="value">{selectedFlight.flightNumber}</span>
            </div>
            <div className="detail">
              <span className="label">Airline:</span>
              <span className="value">{selectedFlight.airline}</span>
            </div>
            <div className="detail">
              <span className="label">Route:</span>
              <span className="value">
                {selectedFlight.source} → {selectedFlight.destination}
              </span>
            </div>
            <div className="detail">
              <span className="label">Departure:</span>
              <span className="value">{formatDateTime(selectedFlight.departureTime)}</span>
            </div>
            <div className="detail">
              <span className="label">Arrival:</span>
              <span className="value">{formatDateTime(selectedFlight.arrivalTime)}</span>
            </div>
            <div className="detail">
              <span className="label">Selected Seats:</span>
              <span className="value">{selectedSeats.join(', ')}</span>
            </div>
          </div>
        </div>

        <div className="confirmation-card">
          <h2>Passenger Details</h2>
          <div className="passengers-table">
              {passengerDetails.map((passenger, index) => (
                <div key={passenger.id || index} className="passenger-row">
                <span className="seat-col">{selectedSeats[index]}</span>
                <span className="name-col">{passenger.name}</span>
                <span className="age-col">{passenger.age} years</span>
                <span className="gender-col">{passenger.gender}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="price-summary">
          <div className="price-item">
            <span>Price per seat:</span>
            <span>{formatCurrency(selectedFlight.price)}</span>
          </div>
          <div className="price-item">
            <span>Number of seats:</span>
            <span>{selectedSeats.length}</span>
          </div>
          <div className="price-item total">
            <span>Total Amount:</span>
            <strong>{formatCurrency(totalPrice)}</strong>
          </div>
        </div>

        <div className="booking-actions">
          <button
            onClick={() => navigate('/booking/passenger-details')}
            className="btn-secondary"
            disabled={loading}
            id="btn-back-passenger"
          >
            ← Back
          </button>
          <button
            onClick={handleConfirmBooking}
            className="btn-confirm"
            disabled={loading}
            id="btn-confirm-booking"
            type="button"
          >
            {loading ? 'Confirming...' : '✓ Confirm Booking'}
          </button>
        </div>

        <p className="confirmation-note">
          ⓘ By confirming, you agree to our terms and conditions.
        </p>
      </div>
    </div>
  );
};

export default BookingConfirmationPage;
