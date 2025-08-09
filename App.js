import { useState } from 'react';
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
      posterURL: "https://sheetmusiclibrary.website/wp-content/uploads/2020/04/Hans-Zimmer-Inception.jpg",
      rating: 8.8
    },
    {
      id: 2,
      title: "The Dark Knight",
      description: "Batman contre le Joker.",
      posterURL: "https://tse2.mm.bing.net/th/id/OIP.8yTXWKVeZCYfJnQN-TnXPgHaHe?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3",
      rating: 9.0
    }
  ]);

  const [filter, setFilter] = useState({ title: '', rating: '' });

  const addMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, id: movies.length + 1 }]);
  };

  const filteredMovies = movies.filter(movie => {
    return (
      movie.title.toLowerCase().includes(filter.title.toLowerCase()) &&
      (filter.rating === '' || movie.rating >= Number(filter.rating))
    );
  });

  return (
    <div className="app">
      <h1>Ma Collection de Films</h1>
      <Filter filter={filter} setFilter={setFilter} />
      <AddMovie onAdd={addMovie} />
      <MovieList movies={filteredMovies} />
      {filteredMovies.map(movie => (
        <div key={movie.id}>
          <h2>{movie.title}</h2>
          <p>{movie.description}</p>
          <p>Note: {movie.rating}</p>
          <img src={movie.posterURL} alt={movie.title} />
        </div>
      ))}
    </div>
  );
}

export default App;