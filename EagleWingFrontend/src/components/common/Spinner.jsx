/**
 * Loading Spinner Component
 */

import React from 'react';
import './Spinner.css';

const Spinner = ({ fullscreen = false }) => {
  return (
    <div className={`spinner-container ${fullscreen ? 'fullscreen' : ''}`}>
      <div className="spinner">
        <div className="spinner-border"></div>
        <p>Loading...</p>
      </div>
    </div>
  );
};

export default Spinner;
