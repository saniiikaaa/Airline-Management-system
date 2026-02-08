/**
 * Root Saga
 * Combines all sagas
 */

import { fork } from 'redux-saga/effects';
import { authSagaWatcher } from './authSaga';
import { flightSagaWatcher } from './flightSaga';
import { bookingSagaWatcher } from './bookingSaga';

export default function* rootSaga() {
  yield fork(authSagaWatcher);
  yield fork(flightSagaWatcher);
  yield fork(bookingSagaWatcher);
}
