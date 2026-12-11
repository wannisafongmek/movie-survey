export function MovieList({ movies, selectedMovie, onSelectMovie, error }) {
    return (
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-slate-800">
          เลือกหนังที่คุณชอบ <span className="text-red-500">*</span>
        </legend>
  
        <div className="space-y-2.5 pt-1">
          {movies.map((movie) => {
            const isChecked = selectedMovie === movie.title;
  
            return (
              <label
                key={movie.title}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition ${
                  isChecked
                    ? "border-indigo-500 bg-indigo-50/40"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  name="favoriteMovie"
                  value={movie.title}
                  checked={isChecked}
                  onChange={() => onSelectMovie(movie.title)}
                  className="mt-1 h-4 w-4 accent-indigo-600"
                />
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    {movie.title} ({movie.year})
                  </div>
                  <div className="text-xs text-slate-500">
                    Director: {movie.director}
                  </div>
                </div>
              </label>
            );
          })}
        </div>
  
        {error && <p className="text-xs font-medium text-red-600">{error}</p>}
      </fieldset>
    );
  }
  