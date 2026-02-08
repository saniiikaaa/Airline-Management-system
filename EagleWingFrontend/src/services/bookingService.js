/**
 * Booking Service
 * Handles all booking-related API calls
 */

import apiClient from './apiClient';
import { API_ENDPOINTS } from '../config/api.config';

export const bookingService = {
  // Create new booking
  createBooking: async (bookingData) => {
    try {
      console.log('Creating booking with data:', bookingData);
      const response = await apiClient.post(API_ENDPOINTS.BOOKINGS.CREATE, bookingData);
      console.log('Booking created successfully:', response.data);
      return response.data;
    } catch (error) {
      console.error('Booking creation error:', error);
      const errorData = error.response?.data;
      throw errorData || { 
        success: false, 
        message: error.message || 'Failed to create booking' 
      };
    }
  },

  // Get user's bookings
  getMyBookings: async () => {
    try {
      const response = await apiClient.get(API_ENDPOINTS.BOOKINGS.GET_MY_BOOKINGS);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to fetch bookings' };
    }
  },

  // Get all bookings (admin only)
  getAllBookings: async () => {
    try {
      const response = await apiClient.get(API_ENDPOINTS.BOOKINGS.GET_ALL_BOOKINGS);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to fetch all bookings' };
    }
  },

  // Cancel booking
  cancelBooking: async (id) => {
    try {
      const response = await apiClient.put(API_ENDPOINTS.BOOKINGS.CANCEL(id));
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to cancel booking' };
    }
  },
};

export default bookingService;
