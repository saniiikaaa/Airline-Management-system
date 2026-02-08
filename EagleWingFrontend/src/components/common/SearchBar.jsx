/**
 * Search Bar Component
 * Used for filtering flights
 */

import React, { useState } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch, onFilter }) => {
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({
      source,
      destination,
      date,
    });
  };

  const handleFilter = () => {
    onFilter({
      source,
      destination,
      date,
      priceRange: {
        min: minPrice ? parseInt(minPrice) : 0,
        max: maxPrice ? parseInt(maxPrice) : 100000,
      },
    });
  };

  const handleReset = () => {
    setSource('');
    setDestination('');
    setDate('');
    setMinPrice('');
    setMaxPrice('');
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSearch} className="search-form">
        <div className="form-group">
          <label>From</label>
          <input
            type="text"
            placeholder="Source city"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>To</label>
          <input
            type="text"
            placeholder="Destination city"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Price Range</label>
          <div className="price-range">
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <span>-</span>
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="btn-search">
          Search
        </button>
        <button type="button" className="btn-filter" onClick={handleFilter}>
          Filter
        </button>
        <button type="button" className="btn-reset" onClick={handleReset}>
          Reset
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
