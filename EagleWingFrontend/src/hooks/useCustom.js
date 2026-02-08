/**
 * Custom React Hooks
 */

import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { logout } from '../redux/slices/authSlice';

// Use auth state
export const useAuth = () => {
  return useSelector((state) => state.auth);
};

// Use flights state
export const useFlights = () => {
  return useSelector((state) => state.flights);
};

// Use bookings state
export const useBookings = () => {
  return useSelector((state) => state.bookings);
};

// Use dispatch
export const useAppDispatch = () => {
  return useDispatch();
};

// Use logout
export const useLogout = () => {
  const dispatch = useDispatch();
  return useCallback(() => {
    dispatch(logout());
  }, [dispatch]);
};

// Use is admin
export const useIsAdmin = () => {
  const auth = useAuth();
  return auth.user?.role === 'admin';
};

// Use is authenticated
export const useIsAuthenticated = () => {
  const auth = useAuth();
  return auth.isAuthenticated;
};

export default {
  useAuth,
  useFlights,
  useBookings,
  useAppDispatch,
  useLogout,
  useIsAdmin,
  useIsAuthenticated,
};
