/**
 * Seat Selection Page
 * Step 2 of booking: Select seats
 */

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectSeat, deselectSeat, nextStep } from '../../redux/slices/bookingSlice';
import SeatGrid from '../../components/customer/SeatGrid';
import './CustomerPages.css';

const SeatSelectionPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedFlight, selectedSeats } = useSelector((state) => state.bookings);

  if (!selectedFlight) {
    return (
      <div className="booking-error">
        <p>No flight selected. Please go back and select a flight.</p>
        <button onClick={() => navigate('/search')} className="btn-primary">
          Back to Search
        </button>
      </div>
    );
  }

  const handleSeatSelect = (seatLabel) => {
    if (selectedSeats.includes(seatLabel)) {
      dispatch(deselectSeat(seatLabel));
    } else {
      dispatch(selectSeat(seatLabel));
    }
  };

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    dispatch(nextStep());
    navigate('/booking/passenger-details');
  };

  return (
    <div className="seat-selection-page">
      <div className="page-header">
        <h1>Select Your Seats</h1>
        <p>Choose your preferred seats for {selectedFlight.flightNumber}</p>
      </div>

      <SeatGrid
        flight={selectedFlight}
        selectedSeats={selectedSeats}
        onSeatSelect={handleSeatSelect}
        bookedSeats={[]} // Add booked seats from API if needed
      />

      <div className="booking-actions">
        <button
          onClick={() => navigate('/search')}
          className="btn-secondary"
        >
          ← Back
        </button>
        <button
          onClick={handleContinue}
          className="btn-primary"
          disabled={selectedSeats.length === 0}
        >
          Continue → Passenger Details
        </button>
      </div>
    </div>
  );
};

export default SeatSelectionPage;
