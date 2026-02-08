/**
 * Seat Grid Component
 * Visual seat layout for flight booking
 */

import React from 'react';
import { getSeatGridWithBookings } from '../../utils/helpers';
import './SeatGrid.css';

const SeatGrid = ({ flight, selectedSeats, onSeatSelect, bookedSeats = [] }) => {
  const seatGrid = getSeatGridWithBookings(flight.totalSeats, bookedSeats);

  const handleSeatClick = (seat) => {
    if (!seat.booked) {
      onSeatSelect(seat.label);
    }
  };

  return (
    <div className="seat-grid-container">
      <h3>Select Your Seats</h3>
      <p className="flight-info">
        {flight.flightNumber} | {flight.source} → {flight.destination}
      </p>

      <div className="seat-legend">
        <div className="legend-item">
          <div className="seat-box available"></div>
          <span>Available</span>
        </div>
        <div className="legend-item">
          <div className="seat-box selected"></div>
          <span>Selected</span>
        </div>
        <div className="legend-item">
          <div className="seat-box booked"></div>
          <span>Booked</span>
        </div>
      </div>

      <div className="seat-grid">
        <div className="screen">✈ COCKPIT ✈</div>

        {seatGrid.map((row, rowIndex) => (
          <div key={rowIndex} className="seat-row">
            {row.map((seat) => (
              <button
                key={seat.id}
                className={`seat ${seat.booked ? 'booked' : 'available'} ${
                  selectedSeats.includes(seat.label) ? 'selected' : ''
                }`}
                onClick={() => handleSeatClick(seat)}
                disabled={seat.booked}
                title={seat.label}
              >
                {seat.label}
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="seat-summary">
        <p>Selected Seats: {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</p>
      </div>
    </div>
  );
};

export default SeatGrid;
