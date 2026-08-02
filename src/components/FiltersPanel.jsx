import { Gamepad2, Monitor, DollarSign, Star, RotateCcw } from "lucide-react";

function FiltersPanel({
  allGenres,
  allPlatforms,
  selectedGenre,
  setSelectedGenre,
  selectedPlatform,
  setSelectedPlatform,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  onReset,
}) {
  return (
    <div className="flex flex-col gap-4">

      {/* Genre Filter */}
      <div className="bg-base-100 rounded-2xl p-4 border border-base-content/5 hover:border-base-content/10 transition-colors">
        <div className="flex items-center gap-2 mb-3">
          <Gamepad2 className="w-4 h-4 text-primary opacity-80" />
          <p className="text-xs font-bold uppercase tracking-wider opacity-60">Genre</p>
        </div>
        <select
          className="select select-bordered select-sm w-full bg-base-200 focus:outline-primary/30 transition-all text-xs font-medium"
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
        >
          <option value="">All Genres</option>
          {allGenres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {/* Platform Filter */}
      <div className="bg-base-100 rounded-2xl p-4 border border-base-content/5 hover:border-base-content/10 transition-colors">
        <div className="flex items-center gap-2 mb-3">
          <Monitor className="w-4 h-4 text-secondary opacity-80" />
          <p className="text-xs font-bold uppercase tracking-wider opacity-60">Platform</p>
        </div>
        <select
          className="select select-bordered select-sm w-full bg-base-200 focus:outline-secondary/30 transition-all text-xs font-medium"
          value={selectedPlatform}
          onChange={(e) => setSelectedPlatform(e.target.value)}
        >
          <option value="">All Platforms</option>
          {allPlatforms.map((platform) => (
            <option key={platform} value={platform}>
              {platform}
            </option>
          ))}
        </select>
      </div>

      {/* Price Filter */}
      <div className="bg-base-100 rounded-2xl p-4 border border-base-content/5 hover:border-base-content/10 transition-colors">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-success opacity-80" />
            <p className="text-xs font-bold uppercase tracking-wider opacity-60">Max Price</p>
          </div>
          <span className="badge badge-success badge-sm font-bold text-success-content">${maxPrice}</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="range range-success range-xs"
        />
        <div className="flex justify-between text-[10px] font-semibold opacity-50 mt-1">
          <span>$0</span>
          <span>$100</span>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="bg-base-100 rounded-2xl p-4 border border-base-content/5 hover:border-base-content/10 transition-colors">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-warning opacity-80" />
            <p className="text-xs font-bold uppercase tracking-wider opacity-60">Min Rating</p>
          </div>
          <span className="text-warning text-xs font-extrabold flex items-center gap-0.5">
            ★ {minRating}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="5"
          step="0.5"
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="range range-warning range-xs"
        />
        <div className="flex justify-between text-[10px] font-semibold opacity-50 mt-1">
          <span>0 ★</span>
          <span>5 ★</span>
        </div>
      </div>

      {/* Reset Button */}
      <button 
        onClick={onReset} 
        className="btn btn-outline btn-sm gap-2 border-base-content/20 hover:bg-error hover:border-error hover:text-error-content transition-all duration-300 font-bold"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Reset Filters
      </button>
    </div>
  );
}

export default FiltersPanel;