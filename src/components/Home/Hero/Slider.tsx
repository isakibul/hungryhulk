"use client";

import React, { useState, useEffect } from "react";

const sliderItems: string[] = [
  "/assets/images/hero/slider/item1.png",
  "/assets/images/hero/slider/item2.png",
  "/assets/images/hero/slider/item3.png",
];

const Slider = (): React.JSX.Element => {
  const [currentItem, setCurrentItem] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentItem((prevItem) => (prevItem + 1) % sliderItems.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div
        className="mt-5 bg-cover bg-center bg-no-repeat min-h-full rounded-2xl"
        style={{ backgroundImage: "url(/assets/images/hero/slider/slider-bg.png)" }}
      >
        <img
          src={sliderItems[currentItem]}
          className="p-6 lg:p-16 transition-all duration-500"
          alt={`Featured dish ${currentItem + 1}`}
        />
      </div>
      <div className="flex gap-2 mt-4">
        {sliderItems.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Show dish ${idx + 1}`}
            onClick={() => setCurrentItem(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              idx === currentItem ? "w-8 bg-yellow" : "w-2.5 bg-gray/40 hover:bg-amber"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
