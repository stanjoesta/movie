import { useState } from 'react';
import { Routes, Route, useParams, Link } from 'react-router-dom';
import MovieList from './component/MovieList';
import AddMovie from './component/AddMovie';
import Filter from './component/Filter';
import './App.css';

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description: "Un voleur qui s'infiltre dans les rêves.",
      posterURL: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80",
      rating: 8.8,
      trailerURL: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
      id: 2,
      title: "The Dark Knight",
      description: "Batman affronte le Joker.",
      posterURL: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
      rating: 9.0,
      trailerURL: "https://www.youtube.com/embed/EXeTwQWrcwY"
    }
  ]);

  const [filter, setFilter] = useState({ title: '', rating: '' });

  const addMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, id: movies.length + 1 }]);
  };

  const filteredMovies = movies.filter(movie => (
    movie.title.toLowerCase().includes(filter.title.toLowerCase()) &&
    (filter.rating === '' || movie.rating >= Number(filter.rating))
  ));

  // Composant pour la page de détails
  const MovieDetails = () => {
    const { id } = useParams();
    const movie = movies.find(m => m.id === parseInt(id));

    if (!movie) return <div>Film introuvable</div>;

    return (
      <div className="movie-details">
        <Link to="/" className="back-button">← Retour</Link>
        <h1>{movie.title}</h1>
        <div className="video-container">
          <iframe 
            src={movie.trailerURL}
            title={`Bande-annonce ${movie.title}`}
            allowFullScreen
          />
        </div>
        <p>{movie.description}</p>
      </div>
    );
  };

  return (
    <Routes>
      <Route path="/" element={
        <>
          <h1>Ma Collection de Films</h1>
          <Filter filter={filter} setFilter={setFilter} />
          <AddMovie onAdd={addMovie} />
          <MovieList movies={filteredMovies} />
        </>
      } />
      <Route path="/movie/:id" element={<MovieDetails />} />
    </Routes>
  );
}

export default App;