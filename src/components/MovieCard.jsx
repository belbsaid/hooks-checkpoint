import React from 'react';

export default function MovieCard({ title, description, posterURL, rating }) {
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={posterURL} alt={title} />
        <div className="movie-rating">
          <span className="rating-star">★</span>
          <span className="rating-value">{rating}</span>
        </div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        <p className="movie-description">{description}</p>
      </div>
    </div>
  );
}
