"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";
import { MdStarRate } from "react-icons/md";
import usePopularMenu from "../../../hooks/usePopularMenu";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const responsive = {
  superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 5 },
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 4 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
  mobile: { breakpoint: { max: 666, min: 0 }, items: 1 },
};

const PopularMenu = (): React.JSX.Element => {
  const popularMenu = usePopularMenu();
  const carouselRef = useRef<Carousel | null>(null);

  return (
    <section className="max-w-7xl mx-auto mt-20 px-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber bg-yellow/15 px-3.5 py-1 rounded-full mb-3">
            Chef&apos;s Selection
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-espresso">
            Popular Dishes
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/menu"
            className="text-sm font-semibold text-amber hover:underline mr-2"
          >
            View full menu
          </Link>
          <button
            type="button"
            aria-label="Previous dishes"
            className="w-11 h-11 flex items-center justify-center text-2xl text-espresso bg-white border border-black/10 rounded-full hover:bg-espresso hover:text-white transition shadow-sm"
            onClick={() => carouselRef.current?.previous(1)}
          >
            <IoIosArrowRoundBack />
          </button>
          <button
            type="button"
            aria-label="Next dishes"
            className="w-11 h-11 flex items-center justify-center text-2xl text-espresso bg-white border border-black/10 rounded-full hover:bg-espresso hover:text-white transition shadow-sm"
            onClick={() => carouselRef.current?.next(1)}
          >
            <IoIosArrowRoundForward />
          </button>
        </div>
      </div>

      {popularMenu.length !== 0 ? (
        <Carousel ref={carouselRef} arrows={false} responsive={responsive} itemClass="px-2.5 pb-6">
          {popularMenu.map((menu, index) => (
            <div
              key={menu._id || index}
              className="group bg-white rounded-2xl overflow-hidden border border-black/5 p-4 shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-[transform,box-shadow] duration-300 h-full flex flex-col"
            >
              <div className="relative overflow-hidden rounded-xl mb-4">
                <img
                  src={menu.imageUrl}
                  alt={menu.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-espresso text-xs font-bold px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                  <MdStarRate className="text-yellow text-base" />
                  {menu.ratings}.0
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-espresso text-center">
                {menu.title}
              </h3>
              <div className="flex justify-center text-xl text-yellow mt-2">
                {Array.from({ length: menu.ratings }, (_, idx) => (
                  <MdStarRate key={idx} />
                ))}
              </div>
            </div>
          ))}
        </Carousel>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {[0, 1, 2, 3].map((n) => (
            <div key={n} className="bg-white p-4 rounded-2xl shadow-soft border border-black/5">
              <Skeleton height="180px" borderRadius="0.75rem" />
              <Skeleton height="24px" className="mt-4" />
              <Skeleton height="18px" width="60%" className="mt-2" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default PopularMenu;
