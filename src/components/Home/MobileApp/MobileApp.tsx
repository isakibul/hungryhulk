import React from "react";
import { FaApple } from "react-icons/fa";

const MobileApp = (): React.JSX.Element => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 my-16">
      <div className="rounded-3xl bg-gradient-to-br from-[#fef3c7] via-[#fdf6e3] to-white border border-yellow/25 p-6 sm:p-8 md:p-14 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 text-center lg:text-left">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber bg-white/80 px-3.5 py-1 rounded-full mb-4">
            Order On The Go
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-espresso leading-tight">
            Never Feel Hungry! Get the HungryHulk App
          </h2>
          <p className="text-sm md:text-base my-6 text-gray leading-relaxed">
            Track deliveries in real time, unlock exclusive app-only deals, and reorder your favorite dishes in seconds.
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
                <p className="text-[10px] uppercase tracking-wider text-white/70">Download on</p>
                <p className="text-sm font-bold">App Store</p>
              </div>
            </a>
            <a
              href="https://play.google.com/store/apps/?hl=en&gl=US"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-espresso ring-1 ring-inset ring-black/10 py-3.5 px-6 rounded-2xl shadow-soft hover:ring-yellow hover:bg-yellow/10 hover:-translate-y-0.5 active:scale-[0.98] transition-[background-color,transform] duration-200 whitespace-nowrap"
            >
              <img src="/assets/images/mobile-app/google-playstore.png" alt="Google Play" className="w-7 h-7 shrink-0" />
              <div className="text-left leading-tight">
                <p className="text-[10px] uppercase tracking-wider text-gray">Get it on</p>
                <p className="text-sm font-bold">Google Play</p>
              </div>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 flex items-end justify-center gap-6">
          <img
            src="/assets/images/mobile-app/mobile-app.png"
            alt="HungryHulk Mobile App"
            className="w-56 sm:w-64 drop-shadow-xl"
          />
          <img
            src="/assets/images/mobile-app/set-menu.png"
            alt="Curated Set Menu"
            className="hidden sm:block w-40 drop-shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default MobileApp;
