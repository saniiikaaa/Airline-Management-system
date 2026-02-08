/**
 * Admin Flights Page
 * Manage flights (CRUD operations)
 */

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchFlightsRequest,
  createFlightRequest,
  updateFlightRequest,
  deleteFlightRequest,
} from '../../redux/slices/flightSlice';
import { formatTime, formatCurrency, formatDuration } from '../../utils/helpers';
import Swal from 'sweetalert2';
import './AdminPages.css';

const AdminFlightsPage = () => {
  const dispatch = useDispatch();
  const { flights, loading } = useSelector((state) => state.flights);
  const { bookings } = useSelector((state) => state.bookings);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedFlightBookings, setSelectedFlightBookings] = useState(null);
  const [selectedFlightDetails, setSelectedFlightDetails] = useState(null);
  const [formData, setFormData] = useState({
    flightNumber: '',
    airline: '',
    source: '',
    destination: '',
    departureTime: '',
    arrivalTime: '',
    duration: '',
    price: '',
    seatsAvailable: '',
    totalSeats: '',
    status: 'scheduled',
  });

  useEffect(() => {
    dispatch(fetchFlightsRequest());
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.flightNumber ||
      !formData.airline ||
      !formData.source ||
      !formData.destination
    ) {
      Swal.fire('Error', 'Please fill all required fields', 'error');
      return;
    }

    if (editingId) {
      dispatch(updateFlightRequest({ id: editingId, data: formData }));
      Swal.fire('Success', 'Flight updated successfully', 'success');
    } else {
      dispatch(createFlightRequest(formData));
      Swal.fire('Success', 'Flight created successfully', 'success');
    }

    resetForm();
  };

  const handleEdit = (flight) => {
    setEditingId(flight._id);
    setFormData(flight);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Delete Flight?',
      text: 'Are you sure you want to delete this flight?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete It',
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deleteFlightRequest(id));
        Swal.fire('Deleted!', 'Flight has been deleted.', 'success');
      }
    });
  };

  const handleViewBookings = (flightId) => {
    const flightBookings = bookings.filter((b) => b.flight === flightId || b.flight?._id === flightId);
    setSelectedFlightBookings({ flightId, bookings: flightBookings });
  };

  const handleViewDetails = (flight) => {
    setSelectedFlightDetails(flight);
  };

  const resetForm = () => {
    setFormData({
      flightNumber: '',
      airline: '',
      source: '',
      destination: '',
      departureTime: '',
      arrivalTime: '',
      duration: '',
      price: '',
      seatsAvailable: '',
      totalSeats: '',
      status: 'scheduled',
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="admin-flights">
      <div className="page-header-admin">
        <h1>Flights Management</h1>
        <button onClick={() => setShowForm(true)} className="btn-add-flight">
          + Add New Flight
        </button>
      </div>

      {showForm && (
        <div className="flight-form-container">
          <form onSubmit={handleSubmit} className="flight-form">
            <h2>{editingId ? 'Edit Flight' : 'Add New Flight'}</h2>

            <div className="form-grid">
              <div className="form-group">
                <label>Flight Number</label>
                <input
                  type="text"
                  name="flightNumber"
                  value={formData.flightNumber}
                  onChange={handleInputChange}
                  placeholder="e.g., EW101"
                  disabled={editingId ? true : false}
                />
              </div>

              <div className="form-group">
                <label>Airline</label>
                <input
                  type="text"
                  name="airline"
                  value={formData.airline}
                  onChange={handleInputChange}
                  placeholder="e.g., EagleWing Airlines"
                />
              </div>

              <div className="form-group">
                <label>Source</label>
                <input
                  type="text"
                  name="source"
                  value={formData.source}
                  onChange={handleInputChange}
                  placeholder="e.g., NYC"
                />
              </div>

              <div className="form-group">
                <label>Destination</label>
                <input
                  type="text"
                  name="destination"
                  value={formData.destination}
                  onChange={handleInputChange}
                  placeholder="e.g., LAX"
                />
              </div>

              <div className="form-group">
                <label>Departure Time</label>
                <input
                  type="datetime-local"
                  name="departureTime"
                  value={formData.departureTime}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Arrival Time</label>
                <input
                  type="datetime-local"
                  name="arrivalTime"
                  value={formData.arrivalTime}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Duration (minutes)</label>
                <input
                  type="number"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  placeholder="e.g., 300"
                />
              </div>

              <div className="form-group">
                <label>Price</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="e.g., 150"
                />
              </div>

              <div className="form-group">
                <label>Seats Available</label>
                <input
                  type="number"
                  name="seatsAvailable"
                  value={formData.seatsAvailable}
                  onChange={handleInputChange}
                  placeholder="e.g., 100"
                />
              </div>

              <div className="form-group">
                <label>Total Seats</label>
                <input
                  type="number"
                  name="totalSeats"
                  value={formData.totalSeats}
                  onChange={handleInputChange}
                  placeholder="e.g., 150"
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleInputChange}>
                  <option value="scheduled">Scheduled</option>
                  <option value="delayed">Delayed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-submit">
                {editingId ? 'Update Flight' : 'Create Flight'}
              </button>
              <button type="button" onClick={resetForm} className="btn-cancel">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="flights-table-container">
        {loading ? (
          <p>Loading flights...</p>
        ) : flights.length === 0 ? (
          <p>No flights found</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Flight Number</th>
                <th>Route</th>
                <th>Departure</th>
                <th>Duration</th>
                <th>Seats</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {flights.map((flight) => (
                <tr key={flight._id}>
                  <td>{flight.flightNumber}</td>
                  <td>
                    {flight.source} → {flight.destination}
                  </td>
                  <td>{formatTime(flight.departureTime)}</td>
                  <td>{formatDuration(flight.duration)}</td>
                  <td>
                    {flight.seatsAvailable}/{flight.totalSeats}
                  </td>
                  <td>{formatCurrency(flight.price)}</td>
                  <td>
                    <span className={`status status-${flight.status}`}>{flight.status}</span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleEdit(flight)}
                      className="btn-edit"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(flight._id)}
                      className="btn-delete"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleViewDetails(flight)}
                      className="btn-view"
                      style={{ marginTop: '0.25rem', marginLeft: '0.25rem' }}
                      title="View full flight details"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleViewBookings(flight._id)}
                      className="btn-edit"
                      style={{ marginTop: '0.25rem' }}
                      title="View who booked this flight"
                    >
                      Bookings
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Flight Bookings Modal */}
      {selectedFlightBookings && (
        <div className="bookings-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Bookings for Flight {flights.find(f => f._id === selectedFlightBookings.flightId)?.flightNumber}</h2>
              <button className="close-btn" onClick={() => setSelectedFlightBookings(null)}>✕</button>
            </div>
            <div className="modal-body">
              {selectedFlightBookings.bookings.length === 0 ? (
                <p>No bookings for this flight</p>
              ) : (
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Customer Name</th>
                      <th>Email</th>
                      <th>Seats</th>
                      <th>Passengers</th>
                      <th>Total Price</th>
                      <th>Status</th>
                      <th>Booked Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedFlightBookings.bookings.map((booking) => (
                      <tr key={booking._id}>
                        <td>{booking.user?.name || 'N/A'}</td>
                        <td>{booking.user?.email || 'N/A'}</td>
                        <td>{booking.seatNumber}</td>
                        <td>{booking.passengers?.length || 0}</td>
                        <td>{formatCurrency(booking.totalPrice)}</td>
                        <td><span className={`status status-${booking.status}`}>{booking.status}</span></td>
                        <td>{new Date(booking.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Flight Details Modal */}
      {selectedFlightDetails && (
        <div className="bookings-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Flight Details - {selectedFlightDetails.flightNumber}</h2>
              <button className="close-btn" onClick={() => setSelectedFlightDetails(null)}>✕</button>
            </div>
            <div className="modal-body">
              <table className="admin-table">
                <tbody>
                  <tr>
                    <th>Flight ID</th>
                    <td>{selectedFlightDetails._id}</td>
                  </tr>
                  <tr>
                    <th>Airline</th>
                    <td>{selectedFlightDetails.airline}</td>
                  </tr>
                  <tr>
                    <th>Route</th>
                    <td>{selectedFlightDetails.source} → {selectedFlightDetails.destination}</td>
                  </tr>
                  <tr>
                    <th>Departure</th>
                    <td>{formatTime(selectedFlightDetails.departureTime)}</td>
                  </tr>
                  <tr>
                    <th>Arrival</th>
                    <td>{formatTime(selectedFlightDetails.arrivalTime)}</td>
                  </tr>
                  <tr>
                    <th>Duration</th>
                    <td>{formatDuration(selectedFlightDetails.duration)}</td>
                  </tr>
                  <tr>
                    <th>Price</th>
                    <td>{formatCurrency(selectedFlightDetails.price)}</td>
                  </tr>
                  <tr>
                    <th>Seats Available</th>
                    <td>{selectedFlightDetails.seatsAvailable}/{selectedFlightDetails.totalSeats}</td>
                  </tr>
                  <tr>
                    <th>Status</th>
                    <td><span className={`status status-${selectedFlightDetails.status}`}>{selectedFlightDetails.status}</span></td>
                  </tr>
                  <tr>
                    <th>Created At</th>
                    <td>{new Date(selectedFlightDetails.createdAt).toLocaleString()}</td>
                  </tr>
                  <tr>
                    <th>Updated At</th>
                    <td>{new Date(selectedFlightDetails.updatedAt || selectedFlightDetails.createdAt).toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminFlightsPage;
