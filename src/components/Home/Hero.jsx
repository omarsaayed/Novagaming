import { Link } from "react-router-dom";
import { useAllData } from "../../hooks/useAllData";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Navigation, Pagination, Autoplay } from "swiper/modules";

function Hero() {
  const { data: games, isLoading } = useAllData();

  if (isLoading) return;

  const heroGames = games?.filter(
    (game) => game.id === 508 || game.id === 642 || game.id === 644,
  );

  return (
    <header className="max-w-8xl mx-auto px-4 pt-20 sm:pt-28 pb-8">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        pagination={{ clickable: true }}
        loop
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        spaceBetween={20}
        className="rounded-2xl overflow-hidden"
      >
        {heroGames.map((game) => (
          <SwiperSlide key={game.id}>
            <div className="relative overflow-hidden rounded-2xl shadow-2xl h-65 sm:h-85 md:h-150 lg:h-150 ">
              {/* Image */}

              <img
                src={game.thumbnail}
                alt={game.title}
                className="w-full h-full object-cover object-top"
              />

              {/* Overlay */}

              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20"></div>

              {/* Content */}

              <div className="absolute inset-0 flex items-center">
                <div className="w-full max-w-xl px-5 sm:px-8 md:px-12">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
                    {game.title}
                  </h1>

                  <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-gray-300 leading-6 max-w-lg line-clamp-2 sm:line-clamp-3">
                    {game.short_description}
                  </p>

                  <div className="mt-5 sm:mt-7 flex flex-col  sm:flex-row gap-3 items-center ">
                    <Link
                      to="/browse"
                      className="btn btn-sm sm:btn-md border-0 text-white"
                      style={{
                        backgroundColor: game.accent,
                      }}
                    >
                      Browse Games
                    </Link>

                    <Link to={`/productdetails/${game.id}`} className="btn btn-sm sm:btn-md btn-outline text-white border-white hover:bg-white hover:text-black">
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </header>
  );
}

export default Hero;
