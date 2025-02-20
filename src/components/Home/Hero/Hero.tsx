import React from "react";
import Slider from "./Slider";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";

const Hero = (): React.JSX.Element => {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-6 pb-10 flex flex-col items-center justify-center xl:gap-16 text-center md:flex-row md:items-center md:justify-between lg:text-start">
      <div className="lg:w-1/2">
        <img className="hidden lg:block mb-4" src="/assets/images/hero/pattern.svg" alt="" />
        <span className="inline-block bg-yellow/20 text-amber text-xs md:text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
          Fresh Ingredients • Fast Delivery
        </span>
        <h1 className="font-righteous text-4xl font-bold lg:text-6xl leading-tight">
          Unleashing the Flavors of Freshness, Served Daily Here
        </h1>
        <p className="text-sm md:text-base text-center lg:text-start font-medium my-7 text-gray leading-relaxed">
          This is a type of restaurant which typically serves fresh food and drinks, in addition to light refreshments such as baked goods or snacks. Crafted with passion for every craving.
        </p>
        <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
          <Link href="/menu">
            <button
              type="button"
              className="flex items-center gap-2 bg-yellow text-black font-semibold py-3 px-7 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition duration-200"
            >
              Explore Our Food Now
              <FaArrowRightLong />
            </button>
          </Link>
          <Link href="/about">
            <button
              type="button"
              className="py-3 px-7 rounded-full border-2 border-amber text-amber font-semibold hover:bg-amber hover:text-white transition duration-200"
            >
              Our Story
            </button>
          </Link>
        </div>
      </div>
      <div className="block md:hidden lg:block mt-8 lg:mt-0">
        <Slider />
        <img
          className="hidden lg:block ml-auto -mt-20 -mr-4"
          src="/assets/images/hero/pattern-right.svg"
          alt=""
        />
      </div>
    </section>
  );
};

export default Hero;
