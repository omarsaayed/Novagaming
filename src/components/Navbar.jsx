import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { Menu, ShoppingCart, X, Search } from "lucide-react";
import { useCart } from "react-use-cart";
import { useAllData } from "../hooks/useAllData";


function SearchInput({ onCloseMobile }) {
  const [inpValue, setInpValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef(null);

  const { data, isLoading } = useAllData();
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (isLoading) return;

  const games = data?.filter((game) =>
    game.title.trim().toLowerCase().includes(inpValue.trim().toLowerCase()),
  );

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <label className=" w-full input input-bordered rounded-2xl items-center gap-2 bg-base-300 flex">
        <Search className="w-4 h-4 opacity-50" />
        <input
          onChange={(ele) => {
            const val = ele.target.value;
            setInpValue(val);
            setIsOpen(val.trim().length > 0);
          }}
          onFocus={() => {
            if (inpValue.trim().length > 0) setIsOpen(true);
          }}
          value={inpValue}
          type="search"
          name="search"
          placeholder="Search store..."
          className="grow bg-transparent outline-none"
          autoComplete="off"
        />
      </label>

      {/* listet nata2eg el search el mnsdla */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-base-100 border border-base-300 rounded-2xl shadow-2xl z-[100] max-h-80 overflow-y-auto overflow-x-hidden">
          <div className="p-2 text-xs font-semibold text-gray-400 border-b border-base-200">
            Search Results
          </div>

          {games &&
            games.map((game) => (
              <Link
                key={game.id}
                to={`/productdetails/${game.id}`}
                onClick={() => {
                  setIsOpen(false);
                  setInpValue("");
                  if (onCloseMobile) onCloseMobile();
                }}
                className="p-3 hover:bg-base-200 transition-colors border-b border-base-200 last:border-none flex items-center gap-3 text-left"
              >
                <div className="w-10 h-10 bg-base-300 rounded-lg flex items-center justify-center font-bold text-xs overflow-hidden">
                  <img src={game.thumbnail} alt={game.title} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-medium text-sm text-white">{game.title}</p>
                  <span className="text-xs text-blue-400">${game.price.toFixed(2)}</span>
                </div>
              </Link>
            ))}

          {games && games.length === 0 && (
            <p className="p-4 text-sm text-center text-gray-400">No games found</p>
          )}
        </div>
      )}
    </div>
  );
}

// 2. el mkon el ra2eesi lel Navbar
function Navbar() {
  const [phonemenu, setphone] = useState(false);
  const { items, totalItems, cartTotal, removeItem } = useCart();

  return (
    <nav className="fixed w-full z-50 transition-all duration-300 bg-base-200 backdrop-blur-sm ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          {/* Logo - left side */}
          <Link
            to="/"
            className="flex items-center space-x-1 group cursor-pointer"
          >
            <div>
              <img
                src="/img/logo.png"
                alt="logo"
                className="w-6 h-6 sm:w-8 sm:h-8"
              />
            </div>
            <span className="text-lg sm:text-xl md:text-2xl font-medium">
              <span className="text-white">Nova</span>
              <span className="text-primary">Gaming</span>
            </span>
          </Link>

          {/* Search - centered (Desktop Only) */}
          <div className="hidden md:flex flex-1 justify-center px-4">
            <SearchInput />
          </div>

          {/* Navigation - right side */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link
              className="text-gray-300 hover:text-white text-sm lg:text-base"
              to="/"
            >
              Home
            </Link>
            <Link
              className="text-gray-300 hover:text-white text-sm lg:text-base"
              to="browse"
            >
              Browse
            </Link>

            <Link className="btn btn-secondary btn-xs lg:btn-sm" to="Login">
              Log in
            </Link>

            {/* icon el cart + preview 3la hover */}
            <div className="relative group">
              <Link
                to="cart"
                className="relative block text-gray-300 hover:text-white"
              >
                <ShoppingCart className="w-5 h-5 lg:w-6 lg:h-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-[10px] w-4 h-4 flex items-center justify-center rounded-full text-white">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* Dropdown - Cart */}
              <div
                className="absolute right-0 top-full mt-2 w-72 bg-base-100 border border-base-300 rounded-lg shadow-xl p-4
                           opacity-0 invisible translate-y-1
                           group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
                           transition-all duration-200 z-50"
              >
                {totalItems === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-2">
                    Your cart is empty
                  </p>
                ) : (
                  <>
                    <p className="text-sm font-semibold mb-3">
                      {totalItems} item{totalItems > 1 ? "s" : ""} in cart
                    </p>
                    <div className="flex flex-col gap-2 mb-3 max-h-40 overflow-y-auto">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between items-center text-sm text-gray-300 gap-2"
                        >
                          <span className="truncate flex-1">
                            {item.name}{" "}
                            {item.quantity > 1 ? `x${item.quantity}` : ""}
                          </span>
                          <span className="">
                            ${item.itemTotal.toFixed(2)}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removeItem(item.id);
                            }}
                            className="btn btn-ghost btn-xs text-error hover:bg-error/10 p-0 min-h-0 h-6 w-6 flex-shrink-0"
                            aria-label="Remove item"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-base-300 pt-2 flex justify-between text-sm font-semibold mb-3">
                      <span>Total</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <Link to="/cart" className="btn btn-primary btn-sm w-full">
                      Checkout
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* zorar el mobile menu */}
          <div className="flex items-center gap-2 md:hidden">
            <Link className="btn btn-secondary btn-xs sm:btn-sm" to="Login">
              Log in
            </Link>
            <button
              className="relative w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-gray-300 hover:text-white"
              onClick={() => setphone((prev) => !prev)}
            >
              {phonemenu ? (
                <X className="w-4 h-4 sm:w-5 sm:h-5 absolute" />
              ) : (
                <Menu className="w-4 h-4 sm:w-5 sm:h-5 absolute" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {phonemenu && (
        <div className="md:hidden bg-base-200 backdrop-blur-lg border-t border-base-100 animate-in slide-in-from-top duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="px-4 py-4 sm:px-6 sm:py-6 space-y-3 sm:space-y-4">
              {/* Search fl mobile - nafs el mkon b khasayso */}
              <SearchInput onCloseMobile={() => setphone(false)} />

              <Link
                className="block text-gray-300 hover:text-white text-sm lg:text-base pt-2"
                to="/"
                onClick={() => setphone(false)}
              >
                Home
              </Link>
              <Link
                className="block text-gray-300 hover:text-white text-sm lg:text-base"
                to="/Browse"
                onClick={() => setphone(false)}
              >
                Browse
              </Link>

              {/* link el cart fl mobile menu */}
              <Link
                className="flex items-center justify-between text-gray-300 hover:text-white text-sm lg:text-base pt-2 border-t border-base-300"
                to="/cart"
                onClick={() => setphone(false)}
              >
                <span className="flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
                  Cart
                </span>
                {totalItems > 0 && (
                  <span className="bg-primary text-[10px] w-4 h-4 flex items-center justify-center rounded-full text-white">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;