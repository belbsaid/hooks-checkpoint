import React, { useState, useEffect } from 'react';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovie from './components/AddMovie';
import { mockMovies } from './data/mockData';

export default function App() {
  // State for movies - initialized from localStorage or mock data
  const [movies, setMovies] = useState(() => {
    const savedMovies = localStorage.getItem('movies');
    return savedMovies ? JSON.parse(savedMovies) : mockMovies;
  });

  // State for filters
  const [filters, setFilters] = useState({
    title: '',
    rating: 0
  });

  // useEffect to persist movies to localStorage
  useEffect(() => {
    localStorage.setItem('movies', JSON.stringify(movies));
  }, [movies]);

  // Filter movies based on current filters
  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title.toLowerCase().includes(filters.title.toLowerCase());
    const matchesRating = movie.rating >= filters.rating;
    return matchesTitle && matchesRating;
  });

  // Handler for filter changes
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Handler for adding new movie
  const handleAddMovie = (newMovie) => {
    setMovies(prevMovies => [...prevMovies, newMovie]);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">🎬</span>
            My Movie Collection
          </h1>
          <p className="app-subtitle">Discover and manage your favorite movies and TV shows</p>
        </div>
      </header>

      <main className="app-main">
        <div className="controls-section">
          <Filter onFilterChange={handleFilterChange} />
          <AddMovie onAddMovie={handleAddMovie} />
        </div>

        <div className="results-info">
          <p>Showing {filteredMovies.length} of {movies.length} movies</p>
        </div>

        <MovieList movies={filteredMovies} />
      </main>
    </div>
  );
}
