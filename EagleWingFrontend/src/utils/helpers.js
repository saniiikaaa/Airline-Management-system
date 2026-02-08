/**
 * Utility Functions
 * Helper functions for common operations
 */

// Format date and time
export const formatDateTime = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatTime = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

// Calculate duration in hours and minutes
export const formatDuration = (minutes) => {
  if (!minutes) return '';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
};

// Get initials from name
export const getInitials = (name) => {
  if (!name) return '';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();
};

// Check if flight is in the past
export const isFlightPast = (departureTime) => {
  return new Date(departureTime) < new Date();
};

// Validate email
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Validate phone
export const isValidPhone = (phone) => {
  const regex = /^\d{10}$/;
  return regex.test(phone.replace(/\D/g, ''));
};

// Generate seat grid (rows and columns)
export const generateSeatGrid = (totalSeats, seatsPerRow = 6) => {
  const rows = Math.ceil(totalSeats / seatsPerRow);
  const seatGrid = [];
  let seatNumber = 1;

  for (let row = 0; row < rows; row++) {
    const rowSeats = [];
    const rowLabel = String.fromCharCode(65 + row); // A, B, C, etc.
    for (let col = 0; col < seatsPerRow && seatNumber <= totalSeats; col++) {
      const seatLabel = `${col + 1}${rowLabel}`;
      rowSeats.push({
        id: seatNumber,
        label: seatLabel,
        available: true,
        booked: false,
      });
      seatNumber++;
    }
    seatGrid.push(rowSeats);
  }

  return seatGrid;
};

// Get seat grid with booked seats
export const getSeatGridWithBookings = (totalSeats, bookedSeats = [], seatsPerRow = 6) => {
  const seatGrid = generateSeatGrid(totalSeats, seatsPerRow);
  
  seatGrid.forEach((row) => {
    row.forEach((seat) => {
      if (bookedSeats.includes(seat.label)) {
        seat.booked = true;
        seat.available = false;
      }
    });
  });

  return seatGrid;
};

// Show notification (using SweetAlert2 if available)
export const showNotification = (type, message) => {
  // This can be integrated with SweetAlert2 later
  console.log(`[${type.toUpperCase()}] ${message}`);
};

// Local storage helpers
export const storageKeys = {
  TOKEN: 'token',
  USER: 'user',
  BOOKINGS_DRAFT: 'bookings_draft',
};

export const setLocalStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const getLocalStorage = (key) => {
  const value = localStorage.getItem(key);
  return value ? JSON.parse(value) : null;
};

export const removeLocalStorage = (key) => {
  localStorage.removeItem(key);
};
