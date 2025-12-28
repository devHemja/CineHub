function MovieCard({ title, poster, rating, movie, isWatchlistPage, setWatchlist }) {

  // Add movie to watchlist (for Home page)
  const addToWatchlist = () => {
    const existing = JSON.parse(localStorage.getItem("watchlist")) || [];
    const alreadyAdded = existing.find(m => m.imdbID === movie.imdbID);

    if (alreadyAdded) {
      alert("Movie already in watchlist");
      return;
    }

    const updated = [...existing, movie];
    localStorage.setItem("watchlist", JSON.stringify(updated));
    alert("Added to watchlist 🎉");
  };

  // Remove movie from watchlist (for Watchlist page)
  const removeFromWatchlist = () => {
    const existing = JSON.parse(localStorage.getItem("watchlist")) || [];
    const updated = existing.filter(m => m.imdbID !== movie.imdbID);
    localStorage.setItem("watchlist", JSON.stringify(updated));
    setWatchlist(updated);
  };

  return (
    <div className="bg-slate-900 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition">
      <img
        src={poster}
        alt={title}
        className="w-full h-72 object-cover text-white"
      />

      <div className="p-4">
        <h2 className="text-lg text-white font-semibold mb-1">{title}</h2>
        <p className="text-sm text-gray-400 mb-3">{rating}</p>

        {isWatchlistPage ? (
          <button
            onClick={removeFromWatchlist}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded transition"
          >
            Remove
          </button>
        ) : (
          <button
            onClick={addToWatchlist}
            className="w-full bg-sky-600 hover:bg-sky-700 text-white py-2 rounded transition"
          >
            + Add to Watchlist
          </button>
        )}
      </div>
    </div>
  );
}

export default MovieCard;
