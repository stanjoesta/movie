import React, { useState } from 'react';

function AddMovie({ onAdd }) {
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(newMovie);
    setNewMovie({
      title: '',
      description: '',
      posterURL: '',
      rating: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="add-movie">
      <input
        type="text"
        placeholder="Titre"
        value={newMovie.title}
        onChange={(e) => setNewMovie({...newMovie, title: e.target.value})}
        required
      />
      <input
        type="text"
        placeholder="Description"
        value={newMovie.description}
        onChange={(e) => setNewMovie({...newMovie, description: e.target.value})}
        required
      />
      <input
        type="url"
        placeholder="URL de l'affiche"
        value={newMovie.posterURL}
        onChange={(e) => setNewMovie({...newMovie, posterURL: e.target.value})}
        required
      />
      <input
        type="number"
        placeholder="Note (0-10)"
        min="0"
        max="10"
        step="0.1"
        value={newMovie.rating}
        onChange={(e) => setNewMovie({...newMovie, rating: e.target.value})}
        required
      />
      <button type="submit">Ajouter un film</button>
    </form>
  );
}

export default AddMovie;