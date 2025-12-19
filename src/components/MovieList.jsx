import React from 'react';
import MovieCard from './MovieCard';

export default function MovieList({ movies }) {
  if (movies.length === 0) {
    return (
      <div className="empty-state">
        <p>No movies found matching your filters.</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          title={movie.title}
          description={movie.description}
          posterURL={movie.posterURL}
          rating={movie.rating}
        />
      ))}
    </div>
  );
}
