import React from "react";
import Link from "next/link";
import { BsCashCoin } from "react-icons/bs";
import { IoFastFoodOutline } from "react-icons/io5";

const About = (): React.JSX.Element => {
  return (
    <section className="max-w-7xl mx-auto px-6 my-24">
      <div className="relative rounded-3xl overflow-hidden shadow-elevated min-h-[540px] flex items-center justify-center">
        <video
          src="/assets/images/about/about-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="object-cover w-full h-full absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/65 to-espresso/50 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 py-16 text-center text-white">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-yellow bg-white/10 border border-white/15 px-4 py-1.5 rounded-full mb-5">
            Our Craft
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5">
            More Than a Meal — An Everyday Culinary Experience
          </h2>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl mx-auto">
            From hand-selected farm ingredients to bold spices and artisanal sauces, every dish leaving our kitchen is crafted to deliver warmth, freshness, and unforgettable flavor.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <div className="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-6 py-3.5 whitespace-nowrap">
              <IoFastFoodOutline className="text-2xl text-yellow shrink-0" />
              <span className="font-semibold text-sm">Seamless Online Order</span>
            </div>
            <div className="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-6 py-3.5 whitespace-nowrap">
              <BsCashCoin className="text-2xl text-yellow shrink-0" />
              <span className="font-semibold text-sm">Cash on Delivery</span>
            </div>
          </div>

          <div className="mt-9">
            <Link href="/about" className="btn-accent py-3.5 px-10">
              Discover Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
