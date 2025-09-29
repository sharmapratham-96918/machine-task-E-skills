import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Card from "./components/Card.jsx";
import { getTheMovies } from "./features/movie/movieSlice.js";

const App = () => {
  const dispatch = useDispatch();
  const { allMovies, isLoading, isError } = useSelector((state) => state.movie);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  // Ensure we always have an array
  const moviesArray = Array.isArray(allMovies) ? allMovies : [];

  // Collect unique genres from all movies (assuming each movie has a `genres` array)
  const genreSet = new Set();
  moviesArray.forEach((m) => {
    if (Array.isArray(m.genres)) {
      m.genres.forEach((g) => genreSet.add(g));
    }
  });
  const genres = ["All", ...Array.from(genreSet)];

  // Filter movies by both title and selected genre
  const filteredMovies = moviesArray.filter((m) => {
    const matchesTitle = m.primaryTitle
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesGenre =
      selectedGenre === "All" ||
      (Array.isArray(m.genres) &&
        m.genres.some(
          (g) => g.toLowerCase() === selectedGenre.toLowerCase()
        ));

    return matchesTitle && matchesGenre;
  });

  useEffect(() => {
    dispatch(getTheMovies());
  }, [dispatch]);

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (isError) return <p className="text-center mt-10">Something went wrong!</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Movie Library</h1>

      {/* Search + Genre Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 justify-center">
        <input
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 border rounded w-full md:w-1/3"
        />

        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="p-2 border rounded w-full md:w-1/6"
        >
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {/* Movie Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <Card key={movie.id} movie={movie} />
          ))
        ) : (
          <p className="text-center col-span-full">No movies found</p>
        )}
      </div>
    </div>
  );
};

export default App;
