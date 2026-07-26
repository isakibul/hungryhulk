import React from "react";
import { FaApple } from "react-icons/fa";
import {
  IoBicycleOutline,
  IoCheckmarkCircle,
  IoFlameOutline,
  IoSparklesOutline,
  IoTimeOutline,
} from "react-icons/io5";

const orderSteps = [
  { label: "Confirmed", done: true },
  { label: "Cooking", done: true },
  { label: "On the way", active: true },
];

const previewDishes = [
  {
    title: "Istanbul Lamb Kebab",
    meta: "Qty 1 · Saffron Rice",
    price: "$18.50",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=160&q=80",
  },
  {
    title: "Truffle Mushroom Risotto",
    meta: "Qty 1 · Extra Parmesan",
    price: "$16.50",
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=160&q=80",
  },
];

const MobileApp = (): React.JSX.Element => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 my-16">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#fef3c7] via-[#fdf6e3] to-white border border-yellow/25 p-6 sm:p-8 md:p-14 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 text-center lg:text-left">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber bg-white/90 border border-yellow/30 px-3.5 py-1 rounded-full mb-4">
            Order On The Go
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-espresso leading-tight">
            Never Feel Hungry! Get the HungryHulk App
          </h2>
          <p className="text-sm md:text-base my-6 text-gray leading-relaxed">
            Track deliveries in real time, unlock exclusive app-only deals, and
            reorder your favorite dishes in seconds.
          </p>
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
            <a
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-espresso text-white py-3.5 px-6 rounded-2xl shadow-[0_8px_20px_-6px_rgba(28,25,23,0.4)] ring-1 ring-inset ring-white/10 hover:bg-amber hover:-translate-y-0.5 active:scale-[0.98] transition-[background-color,transform] duration-200 whitespace-nowrap"
            >
              <FaApple className="text-3xl shrink-0" />
              <div className="text-left leading-tight">
                <p className="text-[10px] uppercase tracking-wider text-white/70">
                  Download on
                </p>
                <p className="text-sm font-bold">App Store</p>
              </div>
            </a>
            <a
              href="https://play.google.com/store/apps/?hl=en&gl=US"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-espresso ring-1 ring-inset ring-black/10 py-3.5 px-6 rounded-2xl shadow-soft hover:ring-yellow hover:bg-yellow/10 hover:-translate-y-0.5 active:scale-[0.98] transition-[background-color,transform] duration-200 whitespace-nowrap"
            >
              <img
                src="/assets/images/mobile-app/google-playstore.png"
                alt="Google Play"
                className="w-7 h-7 shrink-0"
              />
              <div className="text-left leading-tight">
                <p className="text-[10px] uppercase tracking-wider text-gray">
                  Get it on
                </p>
                <p className="text-sm font-bold">Google Play</p>
              </div>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center">
          <div className="relative w-full max-w-md">
            {/* Live Order Preview Card */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-elevated border border-[#e8e0d4]">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-black/[0.06]">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-espresso text-yellow flex items-center justify-center text-lg">
                    <IoBicycleOutline />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray">
                      Live Tracking
                    </p>
                    <p className="text-sm font-bold text-espresso">
                      Order #HH-4829
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  14 min away
                </span>
              </div>

              {/* Delivery progress bar */}
              <div className="py-4 border-b border-black/[0.06]">
                <div className="h-2 w-full rounded-full bg-cream overflow-hidden mb-3">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#d97706] to-[#9a3412]" />
                </div>
                <div className="grid grid-cols-3 gap-2 text-[11px] font-semibold">
                  {orderSteps.map((step) => (
                    <span
                      key={step.label}
                      className={`inline-flex items-center gap-1 ${
                        step.active
                          ? "text-amber justify-end"
                          : step.done
                            ? "text-espresso"
                            : "text-gray"
                      }`}
                    >
                      {step.done && (
                        <IoCheckmarkCircle className="text-amber text-sm shrink-0" />
                      )}
                      {step.active && (
                        <IoTimeOutline className="text-amber text-sm shrink-0" />
                      )}
                      <span className="truncate">{step.label}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Mini order items */}
              <div className="py-4 space-y-3">
                {previewDishes.map((dish) => (
                  <div
                    key={dish.title}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-cream/70 border border-black/[0.04]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={dish.image}
                        alt={dish.title}
                        loading="lazy"
                        decoding="async"
                        className="w-11 h-11 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-espresso truncate">
                          {dish.title}
                        </p>
                        <p className="text-[11px] text-gray truncate">
                          {dish.meta}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-espresso shrink-0">
                      {dish.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* Footer perk strip */}
              <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber">
                  <IoSparklesOutline className="text-base shrink-0" />
                  20% off your first app order
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-espresso bg-cream px-2.5 py-1 rounded-lg">
                  <IoFlameOutline className="text-amber" /> Free Delivery
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileApp;
