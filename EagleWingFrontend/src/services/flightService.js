/**
 * Flight Service
 * Handles all flight-related API calls
 */

import apiClient from './apiClient';
import { API_ENDPOINTS } from '../config/api.config';

export const flightService = {
  // Get all flights
  getAllFlights: async () => {
    try {
      const response = await apiClient.get(API_ENDPOINTS.FLIGHTS.GET_ALL);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to fetch flights' };
    }
  },

  // Get flight by ID
  getFlightById: async (id) => {
    try {
      const response = await apiClient.get(API_ENDPOINTS.FLIGHTS.GET_BY_ID(id));
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to fetch flight' };
    }
  },

  // Create new flight (admin only)
  createFlight: async (flightData) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.FLIGHTS.CREATE, flightData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to create flight' };
    }
  },

  // Update flight (admin only)
  updateFlight: async (id, flightData) => {
    try {
      const response = await apiClient.put(API_ENDPOINTS.FLIGHTS.UPDATE(id), flightData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to update flight' };
    }
  },

  // Delete flight (admin only)
  deleteFlight: async (id) => {
    try {
      const response = await apiClient.delete(API_ENDPOINTS.FLIGHTS.DELETE(id));
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to delete flight' };
    }
  },

  // Search flights (advanced filters)
  searchFlights: async (filters) => {
    try {
      const response = await apiClient.get(API_ENDPOINTS.FLIGHTS.GET_ALL, {
        params: filters,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to search flights' };
    }
  },
};

export default flightService;
