/**
 * Flight Search Page
 * Customer can search and filter flights
 */

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  fetchFlightsRequest,
  setFilters,
  applyFilters,
  clearFilters,
} from '../../redux/slices/flightSlice';
import { setSelectedFlight } from '../../redux/slices/bookingSlice';
import SearchBar from '../../components/common/SearchBar';
import FlightCard from '../../components/common/FlightCard';
import Spinner from '../../components/common/Spinner';
import './CustomerPages.css';
import Swal from 'sweetalert2';

const SearchFlightsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { searchedFlights, filters, loading } = useSelector((state) => state.flights);

  useEffect(() => {
    dispatch(fetchFlightsRequest());
  }, [dispatch]);

  const handleSearch = (searchData) => {
    dispatch(
      setFilters({
        source: searchData.source,
        destination: searchData.destination,
        date: searchData.date,
      })
    );
    dispatch(applyFilters());
  };

  const handleFilter = (filterData) => {
    dispatch(setFilters(filterData));
    dispatch(applyFilters());
  };

  const { user } = useSelector((state) => state.auth);

  const handleFlightSelect = (flight) => {
    // Prevent admins from starting booking flow
    if (user?.role === 'admin') {
      Swal.fire('Access Denied', 'Admins cannot create bookings.', 'error');
      return;
    }
    dispatch(setSelectedFlight(flight));
    navigate('/booking/seat-selection');
  };

  const handleReset = () => {
    dispatch(clearFilters());
  };

  return (
    <div className="search-flights-page">
      <div className="page-header">
        <h1>✈️ Find Your Flight</h1>
        <p>Search and book your next adventure</p>
      </div>

      <SearchBar onSearch={handleSearch} onFilter={handleFilter} />

      <div className="filters-info">
        <p>Found {searchedFlights.length} flights matching your criteria</p>
        {Object.values(filters).some((v) => v !== '' && v !== initialFilters) && (
          <button onClick={handleReset} className="clear-filters-btn">
            Clear Filters
          </button>
        )}
      </div>

      {loading ? (
        <Spinner />
      ) : searchedFlights.length === 0 ? (
        <div className="no-results">
          <p>No flights found matching your criteria</p>
          <button onClick={handleReset} className="btn-primary">
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="flights-list">
          {searchedFlights.map((flight) => (
            <FlightCard
              key={flight._id}
              flight={flight}
              onSelect={() => handleFlightSelect(flight)}
              isSelectable={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const initialFilters = {
  source: '',
  destination: '',
  date: '',
  priceRange: { min: 0, max: 100000 },
  sortBy: 'price',
  sortOrder: 'asc',
};

export default SearchFlightsPage;
