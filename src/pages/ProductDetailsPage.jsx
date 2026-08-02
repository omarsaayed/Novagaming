import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "react-use-cart";
import {
  Star,
  Monitor,
  Calendar,
  Building,
  Layers,
  ShoppingCart,
  CheckCircle,
} from "lucide-react";
import { useAllData } from "../hooks/useAllData";
import GameCard from "../components/Home/GameCard";

const TABS = ["About", "Specifications"];

export default function ProductDetails() {
  const { data } = useAllData();
  const { id } = useParams();
  const game = data?.find((item) => item.id == id);
  const { addItem, inCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("About");

  const handleAddToCart = () => {
    addItem({
      id: game?.id,
      name: game?.title,
      price: game?.price,
      image: game?.thumbnail,
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  // related games - nafs el genre, 4 games
  const relatedGames = data
    ?.filter((g) => g.genre === game?.genre && g.id !== game?.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-base-100 text-base-content py-8 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* breadcrumbs */}
        <div className="text-sm breadcrumbs mb-6 opacity-60">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/Browse">Browse</Link></li>
            <li>{game?.genre}</li>
            <li className="text-primary">{game?.title}</li>
          </ul>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* left column: image + tabs */}
          <div className="lg:col-span-7 space-y-5">

            <div className="relative overflow-hidden rounded-3xl border border-base-300 shadow-2xl bg-base-200 aspect-video">
              <img
                src={game?.thumbnail}
                alt={game?.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 badge badge-primary font-bold p-3 shadow-lg">
                {game?.genre}
              </span>
            </div>

            <div>
              <h1 className="text-2xl md:text-4xl font-black tracking-tight mb-2">
                {game?.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <div className="flex items-center gap-1 bg-warning/10 text-warning px-3 py-1 rounded-full font-bold">
                  <Star className="w-4 h-4 fill-warning" />
                  {game?.rating} / 5
                </div>
                <div className="flex items-center gap-1.5 opacity-70">
                  <Monitor className="w-4 h-4" />
                  {game?.platform}
                </div>
              </div>
            </div>

            {/* tabs */}
            <div role="tablist" className="tabs tabs-boxed bg-base-200 w-fit">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  onClick={() => setActiveTab(tab)}
                  className={`tab ${activeTab === tab ? "tab-active" : ""}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* tab content */}
            {activeTab === "About" ? (
              <p className="text-base-content/70 leading-relaxed text-base bg-base-200 p-5 rounded-2xl border border-base-300">
                {game?.short_description}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 p-3 bg-base-200 border border-base-300 rounded-xl">
                  <Building className="w-5 h-5 text-primary opacity-70" />
                  <div>
                    <span className="block text-xs opacity-50">Developer</span>
                    <span className="font-medium">{game?.developer}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-base-200 border border-base-300 rounded-xl">
                  <Layers className="w-5 h-5 text-primary opacity-70" />
                  <div>
                    <span className="block text-xs opacity-50">Publisher</span>
                    <span className="font-medium">{game?.publisher}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-base-200 border border-base-300 rounded-xl">
                  <Calendar className="w-5 h-5 text-primary opacity-70" />
                  <div>
                    <span className="block text-xs opacity-50">Release Date</span>
                    <span className="font-medium">{game?.release_date}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-base-200 border border-base-300 rounded-xl">
                  <Monitor className="w-5 h-5 text-primary opacity-70" />
                  <div>
                    <span className="block text-xs opacity-50">Platform</span>
                    <span className="font-medium">{game?.platform}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* right column: purchase card sticky */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-base-200 border border-base-300 rounded-3xl shadow-xl p-6 space-y-5">
              <div>
                <span className="text-xs font-semibold opacity-50 block uppercase tracking-wider">
                  Price
                </span>
                <span className="text-4xl font-black">
                  ${game?.price.toFixed(2)}
                </span>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={inCart(game?.id)}
                className={`btn btn-lg rounded-2xl w-full gap-2 transition-all duration-300 ${
                  inCart(game?.id) || isAdded
                    ? "btn-success text-white"
                    : "btn-primary shadow-lg shadow-primary/20 hover:shadow-primary/40"
                }`}
              >
                {inCart(game?.id) ? (
                  <><CheckCircle className="w-5 h-5" /> In Cart</>
                ) : isAdded ? (
                  <><CheckCircle className="w-5 h-5 animate-bounce" /> Added!</>
                ) : (
                  <><ShoppingCart className="w-5 h-5" /> Add to Cart</>
                )}
              </button>

              <div className="divider my-0"></div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="opacity-50">Genre</span>
                  <span className="font-medium">{game?.genre}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-50">Platform</span>
                  <span className="font-medium">{game?.platform}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-50">Release Date</span>
                  <span className="font-medium">{game?.release_date}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* related games */}
        {relatedGames?.length > 0 && (
          <div className="mt-14">
            <h2 className="text-xl font-bold mb-5">You may also like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {relatedGames.map((g) => (
                <GameCard key={g.id} game={g} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}