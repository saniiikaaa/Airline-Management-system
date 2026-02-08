import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Charts = ({ totalBookings = 0, upcoming = 0, completed = 0, topRoutes = [] }) => {
  const pieData = {
    labels: ['Upcoming', 'Completed'],
    datasets: [
      {
        data: [upcoming, completed],
        backgroundColor: ['#3498db', '#2ecc71'],
        hoverOffset: 8,
      },
    ],
  };

  const barData = {
    labels: topRoutes.map((r) => r[0]),
    datasets: [
      {
        label: 'Bookings',
        data: topRoutes.map((r) => r[1]),
        backgroundColor: 'rgba(212,175,55,0.9)',
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
    },
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };

  return (
    <>
      <div className="chart-card">
        <h2>Booking Status</h2>
        <div style={{ maxWidth: 420, margin: '0 auto' }}>
          <Pie data={pieData} options={pieOptions} />
        </div>
      </div>

      <div className="chart-card">
        <h2>Most Booked Routes</h2>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          {topRoutes.length > 0 ? <Bar data={barData} options={barOptions} /> : <p style={{ color: '#b8a87f' }}>No route data</p>}
        </div>
      </div>
    </>
  );
};

export default Charts;
