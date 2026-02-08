/**
 * Flight Redux Slice
 * Manages flight state and search filters
 */

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  flights: [],
  searchedFlights: [],
  selectedFlight: null,
  loading: false,
  error: null,
  filters: {
    source: '',
    destination: '',
    date: '',
    priceRange: { min: 0, max: 100000 },
    sortBy: 'price', // 'price', 'duration'
    sortOrder: 'asc', // 'asc', 'desc'
  },
};

const flightSlice = createSlice({
  name: 'flights',
  initialState,
  reducers: {
    // Fetch all flights
    fetchFlightsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchFlightsSuccess: (state, action) => {
      state.loading = false;
      state.flights = action.payload;
      state.searchedFlights = action.payload;
      state.error = null;
    },
    fetchFlightsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch single flight
    fetchFlightRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchFlightSuccess: (state, action) => {
      state.loading = false;
      state.selectedFlight = action.payload;
      state.error = null;
    },
    fetchFlightFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Create flight
    createFlightRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    createFlightSuccess: (state, action) => {
      state.loading = false;
      state.flights.push(action.payload);
      state.searchedFlights.push(action.payload);
      state.error = null;
    },
    createFlightFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update flight
    updateFlightRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    updateFlightSuccess: (state, action) => {
      state.loading = false;
      const index = state.flights.findIndex((f) => f._id === action.payload._id);
      if (index !== -1) {
        state.flights[index] = action.payload;
        state.searchedFlights = state.flights;
      }
      state.error = null;
    },
    updateFlightFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Delete flight
    deleteFlightRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    deleteFlightSuccess: (state, action) => {
      state.loading = false;
      state.flights = state.flights.filter((f) => f._id !== action.payload);
      state.searchedFlights = state.flights;
      state.error = null;
    },
    deleteFlightFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Set filters
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },

    // Apply filters and search
    applyFilters: (state, action) => {
      let filtered = [...state.flights];

      // Filter by source
      if (state.filters.source) {
        filtered = filtered.filter((f) =>
          f.source.toLowerCase().includes(state.filters.source.toLowerCase())
        );
      }

      // Filter by destination
      if (state.filters.destination) {
        filtered = filtered.filter((f) =>
          f.destination.toLowerCase().includes(state.filters.destination.toLowerCase())
        );
      }

      // Filter by date
      if (state.filters.date) {
        filtered = filtered.filter((f) => {
          const flightDate = new Date(f.departureTime).toDateString();
          const filterDate = new Date(state.filters.date).toDateString();
          return flightDate === filterDate;
        });
      }

      // Filter by price range
      filtered = filtered.filter(
        (f) => f.price >= state.filters.priceRange.min && f.price <= state.filters.priceRange.max
      );

      // Sort flights
      filtered.sort((a, b) => {
        let comparison = 0;

        if (state.filters.sortBy === 'price') {
          comparison = a.price - b.price;
        } else if (state.filters.sortBy === 'duration') {
          comparison = a.duration - b.duration;
        }

        return state.filters.sortOrder === 'asc' ? comparison : -comparison;
      });

      state.searchedFlights = filtered;
    },

    // Clear filters
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.searchedFlights = state.flights;
    },
  },
});

export const {
  fetchFlightsRequest,
  fetchFlightsSuccess,
  fetchFlightsFailure,
  fetchFlightRequest,
  fetchFlightSuccess,
  fetchFlightFailure,
  createFlightRequest,
  createFlightSuccess,
  createFlightFailure,
  updateFlightRequest,
  updateFlightSuccess,
  updateFlightFailure,
  deleteFlightRequest,
  deleteFlightSuccess,
  deleteFlightFailure,
  setFilters,
  applyFilters,
  clearFilters,
} = flightSlice.actions;

export default flightSlice.reducer;
