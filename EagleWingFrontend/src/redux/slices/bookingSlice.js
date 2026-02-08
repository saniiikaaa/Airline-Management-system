/**
 * Booking Redux Slice
 * Manages booking state and seat selection
 */

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  bookings: [],
  userBookings: [],
  selectedFlight: null,
  selectedSeats: [], // Array of seat numbers
  passengerDetails: [], // Array of passenger details
  currentStep: 1, // 1: Flight Selection, 2: Seat Selection, 3: Passenger Details, 4: Confirmation
  loading: false,
  error: null,
  bookingConfirmation: null,
};

const bookingSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    // Fetch user bookings
    fetchUserBookingsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchUserBookingsSuccess: (state, action) => {
      state.loading = false;
      // Ensure payload is always an array
      const bookingsData = Array.isArray(action.payload) ? action.payload : [];
      state.userBookings = bookingsData;
      state.error = null;
    },
    fetchUserBookingsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch all bookings (admin)
    fetchAllBookingsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchAllBookingsSuccess: (state, action) => {
      state.loading = false;
      // Ensure payload is always an array
      const bookingsData = Array.isArray(action.payload) ? action.payload : [];
      state.bookings = bookingsData;
      state.error = null;
    },
    fetchAllBookingsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Select seat
    selectSeat: (state, action) => {
      const seatNumber = action.payload;
      if (!state.selectedSeats.includes(seatNumber)) {
        state.selectedSeats.push(seatNumber);
      }
    },

    // Deselect seat
    deselectSeat: (state, action) => {
      state.selectedSeats = state.selectedSeats.filter((s) => s !== action.payload);
    },

    // Clear selected seats
    clearSelectedSeats: (state) => {
      state.selectedSeats = [];
    },

    // Set selected flight
    setSelectedFlight: (state, action) => {
      state.selectedFlight = action.payload;
      state.currentStep = 2; // Move to seat selection
    },

    // Add passenger
    addPassenger: (state, action) => {
      state.passengerDetails.push(action.payload);
    },

    // Update passenger
    updatePassenger: (state, action) => {
      const index = state.passengerDetails.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.passengerDetails[index] = action.payload;
      }
    },

    // Clear passengers
    clearPassengers: (state) => {
      state.passengerDetails = [];
    },

    // Move to next step
    nextStep: (state) => {
      if (state.currentStep < 4) {
        state.currentStep += 1;
      }
    },

    // Move to previous step
    previousStep: (state) => {
      if (state.currentStep > 1) {
        state.currentStep -= 1;
      }
    },

    // Create booking
    createBookingRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    createBookingSuccess: (state, action) => {
      state.loading = false;
      // Ensure userBookings is an array before pushing
      if (!Array.isArray(state.userBookings)) {
        state.userBookings = [];
      }
      state.userBookings.push(action.payload);
      state.bookingConfirmation = action.payload;
      state.currentStep = 4; // Move to confirmation
      state.error = null;
    },
    createBookingFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Cancel booking
    cancelBookingRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    cancelBookingSuccess: (state, action) => {
      state.loading = false;
      const index = state.userBookings.findIndex((b) => b._id === action.payload);
      if (index !== -1) {
        state.userBookings[index].status = 'CANCELLED';
      }
      state.error = null;
    },
    cancelBookingFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Reset booking flow
    resetBookingFlow: (state) => {
      state.selectedFlight = null;
      state.selectedSeats = [];
      state.passengerDetails = [];
      state.currentStep = 1;
      state.bookingConfirmation = null;
    },
  },
});

export const {
  fetchUserBookingsRequest,
  fetchUserBookingsSuccess,
  fetchUserBookingsFailure,
  fetchAllBookingsRequest,
  fetchAllBookingsSuccess,
  fetchAllBookingsFailure,
  selectSeat,
  deselectSeat,
  clearSelectedSeats,
  setSelectedFlight,
  addPassenger,
  updatePassenger,
  clearPassengers,
  nextStep,
  previousStep,
  createBookingRequest,
  createBookingSuccess,
  createBookingFailure,
  cancelBookingRequest,
  cancelBookingSuccess,
  cancelBookingFailure,
  resetBookingFlow,
} = bookingSlice.actions;

export default bookingSlice.reducer;
