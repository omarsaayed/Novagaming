import { Link } from "react-router-dom";
import { useCart } from "react-use-cart";
import { ShoppingCart } from "lucide-react"; 

function GameCard({ game }) {
  const { addItem } = useCart();

  return (
    <Link to={`/productdetails/${game.id}`} className="group block h-full">
      
      <div 
        data-theme="night" 
        className="bg-base-100 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 border border-base-300 flex flex-col h-full"
      >
        
        {/* sora */}
        <div className="w-full aspect-video overflow-hidden bg-base-200">
          <img
            src={game.thumbnail}
            alt={game.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
          />
        </div>

        {/* content */}
        <div className="p-4 flex flex-col grow gap-2">
          
          {/* genre + rating */}
          <div className="flex items-center justify-between gap-2">
            <span className="badge badge-secondary badge-xs px-2 py-1.5 font-bold text-[10px]">
              {game.genre}
            </span>
            <div className="flex items-center gap-0.5 text-warning text-xs font-bold bg-warning/5 px-1.5 py-0.5 rounded">
              <span>★</span>
              <span>{game.rating}</span>
            </div>
          </div>

          {/* title */}
          <h3 className="font-bold text-sm sm:text-base text-base-content line-clamp-2 min-h-10 group-hover:text-primary transition-colors leading-tight">
            {game.title}
          </h3>

          {/* price + add btn */}
          <div className="flex items-center justify-between gap-2 mt-auto pt-3 border-t border-base-300">
            
            <span className="text-base sm:text-lg font-black text-primary tracking-tight">
              ${game.price.toFixed(2)}
            </span>
            
            <button
              onClick={(e) => {
                e.preventDefault(); 
                e.stopPropagation(); 
                addItem({
                  id: game.id,
                  name: game.title,
                  price: game.price,
                  image: game.thumbnail
                });
              }}
              className="btn btn-primary btn-sm h-8 min-h-0 px-3 text-xs font-bold rounded-lg gap-1.5 shadow-md normal-case hover:scale-105 active:scale-95 transition-all"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Add
            </button>

          </div>
          
        </div>
      </div>
    </Link>
  );
}

export default GameCard;