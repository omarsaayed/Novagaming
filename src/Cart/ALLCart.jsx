import { Link } from "react-router-dom";
import { useCart } from "react-use-cart";
import { Trash2, Minus, Plus, ShoppingCart } from "lucide-react";

function Cart() {
  const {
    items,
    updateItemQuantity,
    removeItem,
    emptyCart,
    totalItems,
    cartTotal,
    isEmpty,
  } = useCart();

  if (isEmpty) {
    return (
      <section className="max-w-6xl mx-auto px-4 pt-24 pb-16 text-center">
        <ShoppingCart className="w-14 h-14 mx-auto mb-4 opacity-30" />
        <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="opacity-60 mb-6">Looks like you haven't added any games yet</p>
        <Link to="/browse" className="btn btn-primary">
          Browse Games
        </Link>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 pt-24 pb-16">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl sm:text-2xl font-bold">
          Your Cart <span className="opacity-50 text-base font-normal">({totalItems})</span>
        </h1>
        <button
          onClick={emptyCart}
          className="btn btn-ghost btn-sm text-error"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-6">

        {/* ================= Cart items ================= */}
        <div className="flex flex-col gap-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-base-100 rounded-2xl p-4 flex items-center gap-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 sm:w-40 sm:h-30 rounded-xl object-center "
              />

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm sm:text-base truncate">
                  {item.name}
                </p>
                <p className="text-xs sm:text-sm opacity-60 text-primary">
                  ${item.price.toFixed(2)}
                </p>
              </div>

              {/* Quantity controls */}
              <div className="flex items-center gap-1 bg-base-200 rounded-lg px-2 py-1">
                <button
                  onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                  className="btn btn-ghost btn-xs px-1"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-sm w-5 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                  className="btn btn-ghost btn-xs px-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Line total - hidden on very small screens to save space */}
              <span className="hidden sm:block font-bold text-sm w-16 text-right">
                ${item.itemTotal.toFixed(2)}
              </span>

              <button
                onClick={() => removeItem(item.id)}
                className="text-base-content/50 hover:text-error transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* ================= Order summary ================= */}
        <div className="bg-base-100 rounded-2xl p-5 h-fit md:sticky md:top-24">
          <h3 className="font-bold mb-4">Order Summary</h3>

          <div className="flex justify-between text-sm mb-2">
            <span className="opacity-60">Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm mb-3">
            <span className="opacity-60">Tax</span>
            <span>$0.00</span>
          </div>

          <div className="border-t border-base-300 pt-3 flex justify-between font-bold text-lg mb-4">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <Link to="/checkout" className="btn btn-primary w-full">
            Checkout
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Cart;