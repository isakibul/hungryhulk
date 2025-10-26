"use client";

import React, { useState, useEffect } from "react";

interface FeaturedDish {
  image: string;
  label: string;
  tag: string;
}

const sliderItems: FeaturedDish[] = [
  {
    image: "/assets/images/hero/slider/item1.png",
    label: "Chef's Signature Bowl",
    tag: "Bestseller",
  },
  {
    image: "/assets/images/hero/slider/item2.png",
    label: "Grilled Artisan Platter",
    tag: "Fresh Daily",
  },
  {
    image: "/assets/images/hero/slider/item3.png",
    label: "Spiced Gourmet Feast",
    tag: "Chef Pick",
  },
];

const Slider = (): React.JSX.Element => {
  const [currentItem, setCurrentItem] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentItem((prevItem) => (prevItem + 1) % sliderItems.length);
    }, 3800);

    return () => clearInterval(interval);
  }, []);

  const active = sliderItems[currentItem];

  return (
    <div className="w-full max-w-lg flex flex-col items-center">
      <div className="relative w-full rounded-3xl bg-white p-6 sm:p-10 shadow-elevated border border-black/5 overflow-hidden">
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-yellow/20 blur-2xl pointer-events-none" />
        <div className="flex justify-between items-center mb-4 relative z-10">
          <span className="text-xs font-bold uppercase tracking-wider bg-yellow/20 text-amber px-3 py-1 rounded-full">
            {active.tag}
          </span>
          <span className="text-xs font-semibold text-gray">
            0{currentItem + 1} / 0{sliderItems.length}
          </span>
        </div>

        <div className="relative z-10 flex items-center justify-center py-4">
          <img
            src={active.image}
            className="w-64 sm:w-80 h-64 sm:h-80 object-contain drop-shadow-xl transition-opacity duration-300"
            alt={active.label}
          />
        </div>

        <div className="relative z-10 mt-4 pt-4 border-t border-black/5 flex items-center justify-between">
          <p className="font-display text-lg font-bold text-espresso">{active.label}</p>
          <div className="flex gap-2">
            {sliderItems.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Show dish ${idx + 1}`}
                onClick={() => setCurrentItem(idx)}
                className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                  idx === currentItem ? "w-7 bg-espresso" : "w-2 bg-gray/30 hover:bg-amber"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
