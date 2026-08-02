import { useState, useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { useAllData } from "../hooks/useAllData";
import GameCard from "../components/Home/GameCard";
import GameCardSkeleton from "../components/skeleton/cardSkeleton";
import FiltersPanel from "../components/FiltersPanel";

const PAGE_SIZE = 12;

function Browse() {
  const { data: games, isLoading, isError } = useAllData();
  const modalRef = useRef(null);

  // genre filter b URL
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedGenre = searchParams.get("genre") || "";

  const setSelectedGenre = (genre) => {
    setSearchParams((prev) => {
      if (genre) {
        prev.set("genre", genre);
      } else {
        prev.delete("genre");
      }
      return prev;
    });
    setVisibleCount(PAGE_SIZE);
  };

  // ba2y el filters
  const [selectedPlatform, setSelectedPlatform] = useState("");
  const [maxPrice, setMaxPrice] = useState(100);
  const [minRating, setMinRating] = useState(0);

  // load more
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const allGenres = useMemo(() => {
    if (!games) return [];
    return [...new Set(games.map((g) => g.genre))];
  }, [games]);

  const allPlatforms = useMemo(() => {
    if (!games) return [];
    return [...new Set(games.map((g) => g.platform))];
  }, [games]);

  const resetFilters = () => {
    setSearchParams((prev) => {
      prev.delete("genre");
      return prev;
    });
    setSelectedPlatform("");
    setMaxPrice(100);
    setMinRating(0);
    setVisibleCount(PAGE_SIZE);
  };

  const filteredGames = useMemo(() => {
    if (!games) return [];
    return games.filter((game) => {
      const matchGenre = !selectedGenre || game.genre === selectedGenre;
      const matchPlatform = !selectedPlatform || game.platform === selectedPlatform;
      const matchPrice = game.price <= maxPrice;
      const matchRating = game.rating >= minRating;
      return matchGenre && matchPlatform && matchPrice && matchRating;
    });
  }, [games, selectedGenre, selectedPlatform, maxPrice, minRating]);

  const visibleGames = filteredGames.slice(0, visibleCount);
  const hasMore = visibleCount < filteredGames.length;

  const filterProps = {
    allGenres,
    allPlatforms,
    selectedGenre,
    setSelectedGenre,
    selectedPlatform,
    setSelectedPlatform: (v) => {
      setSelectedPlatform(v);
      setVisibleCount(PAGE_SIZE);
    },
    maxPrice,
    setMaxPrice: (v) => {
      setMaxPrice(v);
      setVisibleCount(PAGE_SIZE);
    },
    minRating,
    setMinRating: (v) => {
      setMinRating(v);
      setVisibleCount(PAGE_SIZE);
    },
    onReset: resetFilters,
  };

  if (isError) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-error font-medium">Something went wrong loading the games. Try again</p>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-10">
      
      {/* header */}
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Browse Games</h1>

        {/* filters btn ll mobile */}
        <button
          onClick={() => modalRef.current?.showModal()}
          className="btn btn-sm btn-outline md:hidden gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
          </svg>
          Filters
        </button>
      </div>

      {/* main layout */}
      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6 lg:gap-8">

        {/* sidebar filters ll desktop */}
        <aside className="hidden md:block md:sticky md:top-24 self-start bg-base-200/50 p-5 rounded-2xl border border-base-content/5">
          <FiltersPanel {...filterProps} />
        </aside>

        {/* modal filters ll mobile */}
        <dialog ref={modalRef} className="modal modal-bottom sm:modal-middle md:hidden">
          <div className="modal-box bg-base-300">
            <h3 className="font-extrabold text-xl mb-5">Filters</h3>
            <FiltersPanel {...filterProps} />
            <div className="modal-action">
              <form method="dialog" className="w-full">
                <button className="btn btn-primary w-full">Apply Filters</button>
              </form>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>

        {/* games grid */}
        <div className="flex flex-col">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {isLoading
              ? Array.from({ length: PAGE_SIZE }).map((_, i) => (
                  <GameCardSkeleton key={i} />
                ))
              : visibleGames.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
          </div>

          {/* no results */}
          {!isLoading && filteredGames.length === 0 && (
            <div className="text-center py-20 bg-base-200/20 rounded-3xl border border-dashed border-base-content/10 mt-4">
              <p className="text-base-content/60 font-medium">
                No games match these filters. Try changing your selections
              </p>
            </div>
          )}

          {/* load more btn */}
          {!isLoading && hasMore && (
            <div className="flex justify-center mt-10">
              <button
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="btn btn-primary px-8 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
              >
                Load More Games
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Browse;