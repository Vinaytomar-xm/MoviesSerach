import React from 'react';
import MovieCard from './MovieCard';

const MovieGrid = ({ movies, loading, error }) => {
  if (loading) {
    return (
      <div className="results-grid">
        <div className="message">
          <span className="loading">Searching the archives...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="results-grid">
        <div className="message error">{error}</div>
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <div className="results-grid">
        <div className="message">🎬 Enter a movie title to begin your search</div>
      </div>
    );
  }

  return (
    <div className="results-grid">
      {movies.map((movie, index) => (
        <MovieCard key={`${movie.imdbID}-${index}`} movie={movie} />
      ))}
    </div>
  );
};

export default MovieGrid;
