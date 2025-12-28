import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

function Home() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const API_KEY = "19d3e2fe";
  const DEFAULT_QUERY = "batman";

  useEffect(() => {
    async function fetchMovies() {
      try {
        const query = search.trim() === "" ? DEFAULT_QUERY : search;
        const res = await fetch(`https://www.omdbapi.com/?s=${query}&type=movie&page=1&apikey=${API_KEY}`);
        const data = await res.json();

        if (data.Response === "False") {
          setMovies([]);
          setError(data.Error);
          return;
        }

        const uniqueMovies = Array.from(
          new Map(data.Search.map(m => [m.imdbID, m])).values()
        );

        setMovies(uniqueMovies.slice(0, 20));
        setError("");
      } catch {
        setError("Failed to fetch movies");
      }
    }

    fetchMovies();
  }, [search]);

  return (
    <div className="p-6">
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md p-3 rounded-full bg-slate-800 text-white text-center outline-none placeholder-gray-400 focus:ring-2 focus:ring-sky-500 transition"
        />
      </div>

      {error && <p className="text-red-400 mb-4">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map(movie => (
          <MovieCard
            key={movie.imdbID}
            title={movie.Title}
            poster={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/500x750?text=No+Image"}
            rating={movie.Year}
            movie={movie}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
