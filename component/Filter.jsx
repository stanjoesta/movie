import React from 'react';

function Filter({ filter, setFilter }) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Filtrer par titre"
        value={filter.title}
        onChange={(e) => setFilter({...filter, title: e.target.value})}
      />
      <input
        type="number"
        placeholder="Note minimale"
        min="0"
        max="10"
        value={filter.rating}
        onChange={(e) => setFilter({...filter, rating: e.target.value})}
      />
    </div>
  );
}

export default Filter;