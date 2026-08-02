import { useParams } from "react-router-dom";
import GameCard from "../components/Home/GameCard";
import { useCart } from "react-use-cart";
import { useAllData } from "../hooks/useAllData";
import GameCardSkeleton from "../components/skeleton/cardSkeleton";

function CategoryPage() {
  const { data, isLoading } = useAllData();
  const { category } = useParams();
  const games = data?.filter((game) => game.genre === category);
  const { addItem } = useCart();

  return (
    <>
      <div className="grid grid-cols-4 gap-4 my-20">
        {isLoading
          ? [Array(12)].map((_, index) => <GameCardSkeleton key={index} />)
          : games.map((game) => (
              <GameCard key={game.id} addItem={addItem} game={game} />
            ))}
      </div>
    </>
  );
}

export default CategoryPage;
