import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

function Watchlist() {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("watchlist");
    if (stored) setWatchlist(JSON.parse(stored));
  }, []);

  if (watchlist.length === 0) {
    return (
      <div className="p-6 text-center text-gray-400">
        Your watchlist is empty 😢
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">My Watchlist</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {watchlist.map((movie, index) => (
          <MovieCard
            key={movie.imdbID || index}
            title={movie.Title}
            poster={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/500x750?text=No+Image"}
            rating={movie.Year}
            movie={movie}
            isWatchlistPage={true}
            setWatchlist={setWatchlist}
          />
        ))}
      </div>
    </div>
  );
}

export default Watchlist;
