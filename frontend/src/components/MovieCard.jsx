import React from 'react';

const MovieCard = ({ movie }) => {
  const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : null;

  const openIMDb = () => {
    if (movie.imdbID) {
      window.open(`https://www.imdb.com/title/${movie.imdbID}/`, '_blank');
    }
  };

  return (
    <div className="movie-card" onClick={openIMDb} role="button" tabIndex={0}>
      <div className="poster-wrapper">
        {posterUrl ? (
          <img src={posterUrl} alt={movie.Title} className="poster" />
        ) : (
          <div className="poster-placeholder">No Poster</div>
        )}
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <div className="movie-meta">
          <span className="movie-year">{movie.Year}</span>
          <span>•</span>
          <span className="movie-type">{movie.Type}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
