import { Link } from "react-router-dom";
import { useAllData } from "../../hooks/useAllData";
import { Crosshair, Shield, Castle, Swords, ScrollText } from "lucide-react";

function Categories() {
  const { data, isLoading } = useAllData();

  if (isLoading) return null; 

  const gamesByGenre = data?.reduce((acc, game) => {
    acc[game.genre] = (acc[game.genre] || 0) + 1;
    return acc;
  }, {}) || {};

  const genresArray = Object.entries(gamesByGenre).map(([name, count]) => ({
    name,
    count,
  }));

  const genreIcons = {
    Shooter: Crosshair,
    MMORPG: Shield,
    Strategy: Castle,
    MOBA: Swords,
    "Card Game": ScrollText,
  };

  return (
    <section className="container mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-8">Browse by Category</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {genresArray.map((cat) => {
          if (cat.count < 19) return null;

          const Icon = genreIcons[cat.name] || Crosshair;

          return (
            <Link
              key={cat.name}
              
              to={`/browse?genre=${encodeURIComponent(cat.name)}`}
              className="bg-base-100 rounded-2xl p-4 flex flex-col items-center gap-4 transition-all duration-300 hover:bg-base-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-secondary/10">
                <Icon className="w-6 h-6 text-secondary" />
              </div>

              <h3 className="font-bold text-lg text-center">{cat.name}</h3>
              <p className="text-sm opacity-60">{cat.count} Games</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default Categories;