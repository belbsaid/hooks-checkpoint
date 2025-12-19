import React, { useState } from 'react';

export default function Filter({ onFilterChange }) {
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState(0);

  const handleTitleChange = (e) => {
    const value = e.target.value;
    setTitleFilter(value);
    onFilterChange({ title: value, rating: ratingFilter });
  };

  const handleRatingChange = (e) => {
    const value = parseFloat(e.target.value);
    setRatingFilter(value);
    onFilterChange({ title: titleFilter, rating: value });
  };

  return (
    <div className="filter-container">
      <div className="filter-group">
        <label htmlFor="title-filter">
          <span className="filter-icon">🔍</span>
          Search by Title
        </label>
        <input
          id="title-filter"
          type="text"
          placeholder="Enter movie title..."
          value={titleFilter}
          onChange={handleTitleChange}
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="rating-filter">
          <span className="filter-icon">⭐</span>
          Minimum Rating: {ratingFilter.toFixed(1)}
        </label>
        <input
          id="rating-filter"
          type="range"
          min="0"
          max="10"
          step="0.1"
          value={ratingFilter}
          onChange={handleRatingChange}
          className="filter-slider"
        />
        <div className="rating-labels">
          <span>0</span>
          <span>5</span>
          <span>10</span>
        </div>
      </div>
    </div>
  );
}
