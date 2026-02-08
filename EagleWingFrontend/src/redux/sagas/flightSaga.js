/**
 * Flight Sagas
 * Handles flight-related side effects
 */

import { takeLatest, call, put, select } from 'redux-saga/effects';
import {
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
  applyFilters,
} from '../slices/flightSlice';
import flightService from '../../services/flightService';

// Fetch all flights saga
function* fetchFlightsSaga() {
  try {
    const response = yield call(flightService.getAllFlights);
    yield put(fetchFlightsSuccess(response.data || response));
    // Apply any existing filters
    yield put(applyFilters());
  } catch (error) {
    yield put(fetchFlightsFailure(error.message || 'Failed to fetch flights'));
  }
}

// Fetch single flight saga
function* fetchFlightSaga(action) {
  try {
    const response = yield call(flightService.getFlightById, action.payload);
    yield put(fetchFlightSuccess(response.data || response));
  } catch (error) {
    yield put(fetchFlightFailure(error.message || 'Failed to fetch flight'));
  }
}

// Create flight saga
function* createFlightSaga(action) {
  try {
    const response = yield call(flightService.createFlight, action.payload);
    yield put(createFlightSuccess(response.data || response));
  } catch (error) {
    yield put(createFlightFailure(error.message || 'Failed to create flight'));
  }
}

// Update flight saga
function* updateFlightSaga(action) {
  try {
    const response = yield call(
      flightService.updateFlight,
      action.payload.id,
      action.payload.data
    );
    yield put(updateFlightSuccess(response.data || response));
  } catch (error) {
    yield put(updateFlightFailure(error.message || 'Failed to update flight'));
  }
}

// Delete flight saga
function* deleteFlightSaga(action) {
  try {
    yield call(flightService.deleteFlight, action.payload);
    yield put(deleteFlightSuccess(action.payload));
  } catch (error) {
    yield put(deleteFlightFailure(error.message || 'Failed to delete flight'));
  }
}

// Root flight saga
export function* flightSagaWatcher() {
  yield takeLatest(fetchFlightsRequest.type, fetchFlightsSaga);
  yield takeLatest(fetchFlightRequest.type, fetchFlightSaga);
  yield takeLatest(createFlightRequest.type, createFlightSaga);
  yield takeLatest(updateFlightRequest.type, updateFlightSaga);
  yield takeLatest(deleteFlightRequest.type, deleteFlightSaga);
}
