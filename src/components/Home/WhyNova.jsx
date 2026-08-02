import { Gamepad2, Zap, BadgeDollarSign, CreditCard } from "lucide-react";

function WhyNova() {
  return (
    <section className="container mx-auto px-4">
      {/* C   A    R     D         S */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* CARD1 */}
        <div className="bg-base-100 rounded-2xl p-4 text-center flex flex-col items-center gap-2 transition-all duration-300 hover:bg-base-300 hover:-translate-y-2 hover:shadow-xl">
          <BadgeDollarSign className="w-6 h-6" />
          <h1 className="font-bold text-sm sm:text-lg leading-tight ">Great price</h1>
          <p className="text-xs sm:text-sm">Best Deals</p>
        </div>
        {/* card2 */}
        <div className="bg-base-100 rounded-2xl p-4 text-center flex flex-col items-center gap-2 transition-all duration-300 hover:bg-base-300 hover:-translate-y-2 hover:shadow-xl">
          <Zap className="w-6 h-6" />
          <h1 className="font-bold text-sm sm:text-lg leading-tight">Instant Delivery</h1>
          <p className="text-xs sm:text-sm">Digital games</p>
        </div>
        {/* card3 */}
        <div className="bg-base-100 rounded-2xl p-4 text-center flex flex-col items-center gap-2 transition-all duration-300 hover:bg-base-300 hover:-translate-y-2 hover:shadow-xl">
          <Gamepad2 className="w-6 h-6" />
          <h1 className="font-bold text-sm sm:text-lg leading-tight">Huge Collection</h1>
          <p className="text-xs sm:text-sm">1000+ games</p>
        </div>
        {/* card4 */}
        <div className="bg-base-100 rounded-2xl p-4 text-center flex flex-col items-center gap-2 transition-all duration-300 hover:bg-base-300 hover:-translate-y-2 hover:shadow-xl">
          <CreditCard className="w-6 h-6" />
          <h1 className="font-bold text-sm sm:text-lg leading-tight">Safe Payments</h1>
          <p className="text-xs sm:text-sm">Secure checkout</p>
        </div>
      </div>
    </section>
  );
}

export default WhyNova;