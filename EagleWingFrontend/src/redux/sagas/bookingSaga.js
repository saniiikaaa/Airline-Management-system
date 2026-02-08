/**
 * Booking Sagas
 * Handles booking-related side effects
 */

import { takeLatest, call, put } from 'redux-saga/effects';
import {
  fetchUserBookingsRequest,
  fetchUserBookingsSuccess,
  fetchUserBookingsFailure,
  fetchAllBookingsRequest,
  fetchAllBookingsSuccess,
  fetchAllBookingsFailure,
  createBookingRequest,
  createBookingSuccess,
  createBookingFailure,
  cancelBookingRequest,
  cancelBookingSuccess,
  cancelBookingFailure,
} from '../slices/bookingSlice';
import bookingService from '../../services/bookingService';

// Fetch user bookings saga
function* fetchUserBookingsSaga() {
  try {
    const response = yield call(bookingService.getMyBookings);
    const bookingsData = response.data || response.bookings || response || [];
    const bookingsArray = Array.isArray(bookingsData) ? bookingsData : [];
    yield put(fetchUserBookingsSuccess(bookingsArray));
  } catch (error) {
    yield put(fetchUserBookingsFailure(error.message || 'Failed to fetch bookings'));
  }
}

// Fetch all bookings saga (admin)
function* fetchAllBookingsSaga() {
  try {
    const response = yield call(bookingService.getAllBookings);
    // Normalize response to an array
    const bookingsData = response.data || response.bookings || response || [];
    const bookingsArray = Array.isArray(bookingsData) ? bookingsData : [];
    yield put(fetchAllBookingsSuccess(bookingsArray));
  } catch (error) {
    yield put(fetchAllBookingsFailure(error.message || 'Failed to fetch all bookings'));
  }
}

// Create booking saga
function* createBookingSaga(action) {
  try {
    const response = yield call(bookingService.createBooking, action.payload);
    const bookingData = response.data || response;
    
    // Ensure we have a valid booking object with _id
    if (bookingData && (bookingData._id || bookingData.booking?._id)) {
      const finalBooking = bookingData._id ? bookingData : bookingData.booking;
      yield put(createBookingSuccess(finalBooking));
    } else {
      yield put(createBookingFailure('Invalid booking response from server'));
    }
  } catch (error) {
    const errorMessage = error?.response?.data?.message || error?.message || 'Failed to create booking';
    yield put(createBookingFailure(errorMessage));
  }
}

// Cancel booking saga
function* cancelBookingSaga(action) {
  try {
    yield call(bookingService.cancelBooking, action.payload);
    yield put(cancelBookingSuccess(action.payload));
  } catch (error) {
    yield put(cancelBookingFailure(error.message || 'Failed to cancel booking'));
  }
}

// Root booking saga
export function* bookingSagaWatcher() {
  yield takeLatest(fetchUserBookingsRequest.type, fetchUserBookingsSaga);
  yield takeLatest(fetchAllBookingsRequest.type, fetchAllBookingsSaga);
  yield takeLatest(createBookingRequest.type, createBookingSaga);
  yield takeLatest(cancelBookingRequest.type, cancelBookingSaga);
}
