/**
 * Passenger Details Page
 * Step 3 of booking: Enter passenger information
 */

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  addPassenger,
  nextStep,
} from '../../redux/slices/bookingSlice';
import { formatCurrency } from '../../utils/helpers';
import './CustomerPages.css';

const PassengerDetailsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedFlight, selectedSeats = [], passengerDetails = [] } = useSelector(
    (state) => state.bookings || {}
  );
  const { user } = useSelector((state) => state.auth);
  const [currentPassenger, setCurrentPassenger] = useState({
    name: '',
    age: '',
    gender: 'M',
  });

  if (!selectedFlight || selectedSeats.length === 0) {
    return (
      <div className="booking-error">
        <p>Invalid booking state. Please start over.</p>
        <button onClick={() => navigate('/search')} className="btn-primary">
          Back to Search
        </button>
      </div>
    );
  }

  // Prevent admins from accessing passenger booking flow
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

  const handleAddPassenger = () => {
    if (!currentPassenger.name || !currentPassenger.age) {
      alert('Please fill all passenger details');
      return;
    }

    if (passengerDetails.length < selectedSeats.length) {
      dispatch(
        addPassenger({
          id: Date.now(),
          ...currentPassenger,
        })
      );
      setCurrentPassenger({ name: '', age: '', gender: 'M' });
    }
  };

  const handleContinue = () => {
    if (passengerDetails.length !== selectedSeats.length) {
      alert(
        `Please add details for all ${selectedSeats.length} passengers`
      );
      return;
    }

    dispatch(nextStep());
    navigate('/booking/confirmation');
  };

  const totalPrice = selectedFlight.price * selectedSeats.length;

  return (
    <div className="passenger-details-page">
      <div className="page-header">
        <h1>Passenger Details</h1>
        <p>Enter details for all passengers ({selectedSeats.length} passengers)</p>
      </div>

      <div className="passenger-form">
        <h3>Add Passenger {passengerDetails.length + 1}</h3>

        <div className="form-grid">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={currentPassenger.name}
              onChange={(e) =>
                setCurrentPassenger({ ...currentPassenger, name: e.target.value })
              }
              placeholder="Enter passenger name"
            />
          </div>

          <div className="form-group">
            <label>Age</label>
            <input
              type="number"
              value={currentPassenger.age}
              onChange={(e) =>
                setCurrentPassenger({ ...currentPassenger, age: e.target.value })
              }
              placeholder="Enter age"
              min="1"
              max="120"
            />
          </div>

          <div className="form-group">
            <label>Gender</label>
            <select
              value={currentPassenger.gender}
              onChange={(e) =>
                setCurrentPassenger({ ...currentPassenger, gender: e.target.value })
              }
            >
              <option value="M">Male</option>
              <option value="F">Female</option>
              <option value="O">Other</option>
            </select>
          </div>
        </div>

        <button onClick={handleAddPassenger} className="btn-add-passenger">
          + Add Passenger
        </button>
      </div>

      {passengerDetails.length > 0 && (
        <div className="passengers-list">
          <h3>Passengers Added ({passengerDetails.length}/{selectedSeats.length})</h3>
          {passengerDetails.map((passenger, index) => (
            <div key={passenger.id || index} className="passenger-item">
              <span>{index + 1}. {passenger.name} (Age: {passenger.age})</span>
              <span className="seat-label">Seat: {selectedSeats[index]}</span>
            </div>
          ))}
        </div>
      )}

      <div className="booking-summary">
        <div className="summary-item">
          <span>Flight:</span>
          <strong>{selectedFlight.flightNumber}</strong>
        </div>
        <div className="summary-item">
          <span>Route:</span>
          <strong>{selectedFlight.source} → {selectedFlight.destination}</strong>
        </div>
        <div className="summary-item">
          <span>Seats:</span>
          <strong>{selectedSeats.join(', ')}</strong>
        </div>
        <div className="summary-item">
          <span>Price per seat:</span>
          <strong>{formatCurrency(selectedFlight.price)}</strong>
        </div>
        <div className="summary-item total">
          <span>Total Price:</span>
          <strong>{formatCurrency(totalPrice)}</strong>
        </div>
      </div>

      <div className="booking-actions">
        <button
          onClick={() => navigate('/booking/seat-selection')}
          className="btn-secondary"
        >
          ← Back
        </button>
        <button
          onClick={handleContinue}
          className="btn-primary"
          disabled={passengerDetails.length !== selectedSeats.length}
        >
          Review Booking →
        </button>
      </div>
    </div>
  );
};

export default PassengerDetailsPage;
