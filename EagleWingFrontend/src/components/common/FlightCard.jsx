/**
 * Flight Card Component
 * Displays flight information in a card format
 */

import React from 'react';
import { formatTime, formatDuration, formatCurrency } from '../../utils/helpers';
import './FlightCard.css';

const FlightCard = ({ flight, onSelect, isSelectable = false, selected = false }) => {
  const departureTime = formatTime(flight.departureTime);
  const arrivalTime = formatTime(flight.arrivalTime);
  const duration = formatDuration(flight.duration);
  const price = formatCurrency(flight.price);

  return (
    <div className={`flight-card ${selected ? 'selected' : ''}`}>
      <div className="flight-header">
        <h3>{flight.airline}</h3>
        <span className={`status status-${flight.status}`}>{flight.status}</span>
      </div>

      <div className="flight-number">Flight: {flight.flightNumber}</div>

      <div className="flight-route">
        <div className="route-item">
          <div className="time">{departureTime}</div>
          <div className="location">{flight.source}</div>
        </div>

        <div className="route-arrow">
          <div className="arrow-line">✈️</div>
          <div className="duration">{duration}</div>
        </div>

        <div className="route-item">
          <div className="time">{arrivalTime}</div>
          <div className="location">{flight.destination}</div>
        </div>
      </div>

      <div className="flight-details">
        <div className="detail-item">
          <span className="label">Seats Available:</span>
          <span className="value">{flight.seatsAvailable}/{flight.totalSeats}</span>
        </div>
      </div>

      <div className="flight-footer">
        <div className="price">{price}</div>
        {isSelectable && (
          <button
            className={`select-btn ${selected ? 'selected' : ''}`}
            onClick={onSelect}
          >
            {selected ? '✓ Selected' : 'Select'}
          </button>
        )}
      </div>
    </div>
  );
};

export default FlightCard;
