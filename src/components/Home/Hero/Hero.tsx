import React from "react";
import Slider from "./Slider";
import Link from "next/link";
import { FaArrowRightLong, FaStar } from "react-icons/fa6";
import Badge from "../../Badge";

const Hero = (): React.JSX.Element => {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-10 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-6 text-center lg:text-left">
        <Badge variant="accent">
          <FaStar className="text-yellow" /> Rated 4.9/5 by 10,000+ Food Lovers
        </Badge>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-espresso leading-[1.1] mt-6">
          Unleashing the Flavors of{" "}
          <span className="text-amber italic">Freshness</span>, Served Daily
        </h1>
        <p className="text-sm sm:text-base text-gray leading-relaxed my-7 max-w-xl mx-auto lg:mx-0">
          Experience handcrafted culinary creations made with locally sourced produce, artisanal spices, and chef-curated recipes—delivered piping hot or enjoyed in our warm dining room.
        </p>

        <div className="flex flex-wrap gap-3.5 justify-center lg:justify-start">
          <Link href="/menu" className="btn-primary group py-3.5 px-8">
            Explore Our Menu
            <FaArrowRightLong className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <Link href="/reserve" className="btn-secondary py-3.5 px-8">
            Book a Table
          </Link>
        </div>

        <div className="mt-10 pt-8 border-t border-black/10 flex items-start justify-center lg:justify-start gap-5 sm:gap-8 text-left">
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold text-espresso whitespace-nowrap">
              30 min
            </p>
            <p className="text-xs text-gray">Average Delivery</p>
          </div>
          <div className="h-8 w-px bg-black/10 shrink-0 mt-1" />
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold text-espresso whitespace-nowrap">
              100%
            </p>
            <p className="text-xs text-gray">Fresh Ingredients</p>
          </div>
          <div className="h-8 w-px bg-black/10 shrink-0 mt-1" />
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold text-espresso whitespace-nowrap">
              50+
            </p>
            <p className="text-xs text-gray">Signature Dishes</p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 flex justify-center">
        <Slider />
      </div>
    </section>
  );
};

export default Hero;
