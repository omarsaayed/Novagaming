import { Link } from "react-router-dom";
import { useAllData } from "../../hooks/useAllData";
import { useCart } from "react-use-cart";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import GameCard from "./GameCard";

function PopularGames({ sectionName, start=20, end=30 }) {
  const { data: games, isLoading } = useAllData();
  const { addItem } = useCart();

  if (isLoading) return;

  const popularGames = games?.slice(start, end);

  return (
    <section className="max-w-8xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold">{sectionName}</h2>
        <Link to="/Browse" className="text-primary text-sm hover:underline">
          View All →
        </Link>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation
        loop
        spaceBetween={16}
        slidesPerView={1.3}
        style={{ "--swiper-navigation-size": "18px" }}
        breakpoints={{
          480: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
      >
        {popularGames.map((game) => (
          <SwiperSlide key={game.id}>
            <GameCard addItem={addItem} game={game} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default PopularGames;
