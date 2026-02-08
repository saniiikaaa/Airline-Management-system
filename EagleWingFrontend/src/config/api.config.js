/**
 * API Configuration
 * Handles environment-based API endpoints and client setup
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1';

export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
  },
  
  // Flight endpoints
  FLIGHTS: {
    GET_ALL: '/flight',
    GET_BY_ID: (id) => `/flight/${id}`,
    CREATE: '/flight/create',
    UPDATE: (id) => `/flight/update/${id}`,
    DELETE: (id) => `/flight/delete/${id}`,
  },
  
  // Booking endpoints
  BOOKINGS: {
    CREATE: '/bookings/create',
    GET_MY_BOOKINGS: '/bookings',
    GET_ALL_BOOKINGS: '/bookings/all',
    CANCEL: (id) => `/bookings/${id}/cancel`,
  },
};

export default API_BASE_URL;
