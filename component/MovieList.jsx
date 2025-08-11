import React from 'react';
import { Link } from 'react-router-dom';

export default function MovieList({ movies }) {
  return (
    <div className="movie-list">
      {movies.map(movie => (
        <Link to={`/movie/${movie.id}`} key={movie.id} className="movie-card">
          <img src={movie.posterURL} alt={movie.title} />
          <div className="movie-info">
            <h2>{movie.title}</h2>
            <p>{movie.description}</p>
            <span className="rating">{movie.rating}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}