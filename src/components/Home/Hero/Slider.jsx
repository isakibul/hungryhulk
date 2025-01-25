"use client";

import { useState, useEffect } from "react";

const sliderItems = [
  "/assets/images/hero/slider/item1.png",
  "/assets/images/hero/slider/item2.png",
  "/assets/images/hero/slider/item3.png",
];

const Slider = () => {
  const [currentItem, setCurrentItem] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentItem((prevItem) => (prevItem + 1) % sliderItems.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="mt-5 bg-cover bg-center bg-no-repeat min-h-full"
      style={{ backgroundImage: "url(/assets/images/hero/slider/slider-bg.png)" }}
    >
      <img src={sliderItems[currentItem]} className="p-6 lg:p-20" alt="Featured dish" />
    </div>
  );
};

export default Slider;
