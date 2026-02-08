/**
 * Auth Sagas
 * Handles authentication side effects
 */

import { takeLatest, call, put } from 'redux-saga/effects';
import {
  loginRequest,
  loginSuccess,
  loginFailure,
  registerRequest,
  registerSuccess,
  registerFailure,
} from '../slices/authSlice';
import authService from '../../services/authService';

// Login saga
function* loginSaga(action) {
  try {
    const response = yield call(authService.login, action.payload);
    yield put(loginSuccess({ user: response.user, token: response.token }));
  } catch (error) {
    yield put(loginFailure(error.message || 'Login failed'));
  }
}

// Register saga
function* registerSaga(action) {
  try {
    const response = yield call(authService.register, action.payload);
    yield put(registerSuccess({ user: response.user, token: response.token }));
  } catch (error) {
    yield put(registerFailure(error.message || 'Registration failed'));
  }
}

// Root auth saga
export function* authSagaWatcher() {
  yield takeLatest(loginRequest.type, loginSaga);
  yield takeLatest(registerRequest.type, registerSaga);
}
