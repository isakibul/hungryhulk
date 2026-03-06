import React from "react";
import Slider from "./Slider";
import Link from "next/link";
import { FaArrowRightLong, FaStar } from "react-icons/fa6";
import Badge from "../../Badge";

const Hero = (): React.JSX.Element => {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 pt-6 sm:pt-10 pb-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <div className="lg:col-span-6 text-center lg:text-left">
        <Badge variant="accent">
          <FaStar className="text-yellow" /> Rated 4.9/5 by 10,000+ Food Lovers
        </Badge>
        <h1 className="font-display text-[34px] sm:text-5xl lg:text-6xl font-bold tracking-tight text-espresso leading-[1.08] mt-4 sm:mt-6">
          Unleashing the Flavors of{" "}
          <span className="text-amber italic">Freshness</span>, Served Daily
        </h1>
        <p className="text-sm sm:text-base text-gray leading-relaxed my-5 sm:my-7 max-w-xl mx-auto lg:mx-0">
          Experience handcrafted culinary creations made with locally sourced produce, artisanal spices, and chef-curated recipes—delivered piping hot or enjoyed in our warm dining room.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-3.5 justify-center lg:justify-start">
          <Link
            href="/menu"
            className="btn-primary group w-full sm:w-auto py-3.5 px-8"
          >
            Explore Our Menu
            <FaArrowRightLong className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/reserve"
            className="btn-secondary w-full sm:w-auto py-3.5 px-8"
          >
            Book a Table
          </Link>
        </div>

        <div className="mt-7 sm:mt-10 lg:pt-8 lg:border-t lg:border-black/10 grid grid-cols-3 divide-x divide-black/10 lg:divide-x-0 bg-white/85 lg:bg-transparent rounded-2xl lg:rounded-none py-4 px-2 lg:p-0 border border-[#e8e0d4] lg:border-0 shadow-soft lg:shadow-none lg:flex lg:items-start lg:justify-start lg:gap-8 text-center lg:text-left">
          <div className="px-2 lg:px-0">
            <p className="font-display text-lg sm:text-2xl font-bold text-espresso whitespace-nowrap">
              30 min
            </p>
            <p className="text-[11px] sm:text-xs text-gray leading-tight mt-0.5">
              Avg. Delivery
            </p>
          </div>
          <div className="hidden lg:block h-8 w-px bg-black/10 shrink-0 mt-1" />
          <div className="px-2 lg:px-0">
            <p className="font-display text-lg sm:text-2xl font-bold text-espresso whitespace-nowrap">
              100%
            </p>
            <p className="text-[11px] sm:text-xs text-gray leading-tight mt-0.5">
              Fresh Daily
            </p>
          </div>
          <div className="hidden lg:block h-8 w-px bg-black/10 shrink-0 mt-1" />
          <div className="px-2 lg:px-0">
            <p className="font-display text-lg sm:text-2xl font-bold text-espresso whitespace-nowrap">
              50+
            </p>
            <p className="text-[11px] sm:text-xs text-gray leading-tight mt-0.5">
              Signature Dishes
            </p>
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
