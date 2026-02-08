/**
 * Admin Dashboard Page
 * Overview of key metrics and KPIs
 */

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFlightsRequest } from '../../redux/slices/flightSlice';
import { fetchAllBookingsRequest } from '../../redux/slices/bookingSlice';
import { formatCurrency } from '../../utils/helpers';
import './AdminPages.css';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const AdminDashboardPage = () => {
  const dispatch = useDispatch();
  const { flights = [] } = useSelector((state) => state.flights || {});
  const { bookings = [] } = useSelector((state) => state.bookings || {});

  useEffect(() => {
    dispatch(fetchFlightsRequest());
    dispatch(fetchAllBookingsRequest());
  }, [dispatch]);

  // Calculate KPIs
  const totalFlights = flights.length;
  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
  const activeFlights = flights.filter((f) => f.status === 'scheduled').length;
  
  // Flight status distribution for stacked chart
  const scheduledFlights = flights.filter((f) => f.status === 'scheduled').length;
  const completedFlights = flights.filter((f) => f.status === 'completed').length;
  const cancelledFlights = flights.filter((f) => f.status === 'cancelled').length;
  
  const bookingsByRoute = {};

  bookings.forEach((booking) => {
    const flightId = booking.flight;
    if (!bookingsByRoute[flightId]) {
      bookingsByRoute[flightId] = 0;
    }
    bookingsByRoute[flightId]++;
  });

  const topRoutes = Object.entries(bookingsByRoute)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Chart Data
  const pieChartData = {
    labels: ['Flights', 'Bookings'],
    datasets: [
      {
        data: [totalFlights, totalBookings],
        backgroundColor: ['#d4af37', '#3498db'],
        hoverOffset: 8,
      },
    ],
  };

  const barChartData = {
    labels: ['Total Flights', 'Total Bookings', 'Active Flights'],
    datasets: [
      {
        label: 'Count',
        data: [totalFlights, totalBookings, activeFlights],
        backgroundColor: ['#d4af37', '#2ecc71', '#f0e68c'],
      },
    ],
  };

  const stackedChartData = {
    labels: ['Flight Status'],
    datasets: [
      {
        label: 'Scheduled',
        data: [scheduledFlights],
        backgroundColor: '#3498db',
      },
      {
        label: 'Completed',
        data: [completedFlights],
        backgroundColor: '#2ecc71',
      },
      {
        label: 'Cancelled',
        data: [cancelledFlights],
        backgroundColor: '#ff6b6b',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
    },
  };

  const stackedChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    plugins: {
      legend: { position: 'right' },
    },
    scales: {
      x: {
        stacked: true,
        beginAtZero: true,
      },
      y: {
        stacked: true,
      },
    },
  };

  return (
    <div className="admin-dashboard">
      <h1>Dashboard</h1>

      {/* Charts Section - Horizontal Layout */}
      <div className="dashboard-charts-grid">
        <div className="dashboard-chart-card">
          <h2>Flights vs Bookings</h2>
          <div className="chart-wrapper">
            <Pie data={pieChartData} options={chartOptions} />
          </div>
        </div>

        <div className="dashboard-chart-card">
          <h2>Overview Metrics</h2>
          <div className="chart-wrapper">
            <Bar data={barChartData} options={chartOptions} />
          </div>
        </div>

        <div className="dashboard-chart-card">
          <h2>Flight Status Distribution</h2>
          <div className="chart-wrapper">
            <Bar data={stackedChartData} options={stackedChartOptions} />
          </div>
        </div>
      </div>

      {/* KPI Summary Cards below charts */}
      <div className="kpi-summary">
        <div className="kpi-summary-item">
          <h3>Total Revenue</h3>
          <p className="kpi-summary-value">{formatCurrency(totalRevenue)}</p>
        </div>
        <div className="kpi-summary-item">
          <h3>Total Flights</h3>
          <p className="kpi-summary-value">{totalFlights}</p>
        </div>
        <div className="kpi-summary-item">
          <h3>Total Bookings</h3>
          <p className="kpi-summary-value">{totalBookings}</p>
        </div>
        <div className="kpi-summary-item">
          <h3>Active Flights</h3>
          <p className="kpi-summary-value">{activeFlights}</p>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Popular Routes</h2>
        {topRoutes.length > 0 ? (
          <table className="routes-table">
            <thead>
              <tr>
                <th>Flight ID</th>
                <th>Bookings</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topRoutes.map(([flightId, count]) => {
                const flight = flights.find((f) => f._id === flightId);
                const flightBookings = bookings.filter((b) => b.flight === flightId);
                const revenue = flightBookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);

                return (
                  <tr key={flightId}>
                    <td>{flight?.flightNumber}</td>
                    <td>{count}</td>
                    <td>{formatCurrency(revenue)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <p>No bookings yet</p>
        )}
      </div>

      <div className="dashboard-section">
        <h2>Recent Bookings</h2>
        {bookings.length > 0 ? (
          <table className="recent-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Flight</th>
                <th>Seats</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.slice(-5).reverse().map((booking) => {
                const flight = flights.find((f) => f._id === booking.flight);
                return (
                  <tr key={booking._id}>
                    <td>{booking._id.slice(-6)}</td>
                    <td>{flight?.flightNumber || 'N/A'}</td>
                    <td>{booking.seatNumber}</td>
                    <td>{formatCurrency(booking.totalPrice)}</td>
                    <td>
                      <span className={`status status-${booking.status}`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <p>No bookings yet</p>
        )}
      </div>
    </div>
  );
};

export default AdminDashboardPage;
