import React, { useState } from "react";

const App = () => {
  
  const [movies, setMovies] = useState([
    { id: 1, title: "Inception", year: 2010 },
    { id: 2, title: "Interstellar", year: 2014 },
    { id: 3, title: "The Dark Knight", year: 2008 },
  ]);

  
  const [newMovie, setNewMovie] = useState("");
  const [newYear, setNewYear] = useState("");

  
  const addMovie = () => {
    if (newMovie.trim() !== "" && newYear.trim() !== "") {
      const newMovieObj = {
        id: movies.length + 1,
        title: newMovie,
        year: newYear,
      };
      setMovies([...movies, newMovieObj]);
      setNewMovie("");
      setNewYear("");
    }
  };

  return (
    <div className="movielist">
      <h1> Movie List🎬</h1>

      <input
        type="text"
        placeholder="Enter movie name"
        value={newMovie}
        onChange={(e) => setNewMovie(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter release year"
        value={newYear}
        onChange={(e) => setNewYear(e.target.value)}
      />
      <button onClick={addMovie}>Add Movie</button>

      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            {movie.title} ({movie.year})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;