"use client";

import React, { useRef } from "react";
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
    <section className="max-w-7xl mx-auto mt-20 px-4">
      <div className="flex justify-between items-center mb-10 px-2">
        <div>
          <p className="text-xs uppercase tracking-widest font-semibold text-amber mb-1">
            Chef&apos;s Selection
          </p>
          <h2 className="font-righteous text-2xl md:text-5xl font-bold">Popular Menu</h2>
        </div>
        <div className="flex gap-3 items-center">
          <button
            type="button"
            aria-label="Previous dishes"
            className="text-2xl md:text-3xl text-amber border-2 border-yellow rounded-full p-2 hover:bg-yellow hover:text-black transition duration-200"
            onClick={() => carouselRef.current?.previous(1)}
          >
            <IoIosArrowRoundBack />
          </button>
          <button
            type="button"
            aria-label="Next dishes"
            className="text-2xl md:text-3xl text-amber border-2 border-yellow rounded-full p-2 hover:bg-yellow hover:text-black transition duration-200"
            onClick={() => carouselRef.current?.next(1)}
          >
            <IoIosArrowRoundForward />
          </button>
        </div>
      </div>

      <div>
        {popularMenu.length !== 0 ? (
          <Carousel ref={carouselRef} arrows={false} responsive={responsive} itemClass="px-2 pb-4">
            {popularMenu.map((menu, index) => (
              <div
                key={menu._id || index}
                className="bg-white rounded-xl overflow-hidden flex flex-col gap-4 text-center p-5 shadow-md hover:shadow-xl transition duration-300 h-full"
              >
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={menu.imageUrl}
                    alt={menu.title}
                    className="w-full h-48 object-cover hover:scale-105 transition duration-300"
                  />
                </div>
                <p className="font-righteous text-2xl">{menu.title}</p>
                <div className="flex justify-center text-2xl text-yellow">
                  {Array.from({ length: menu.ratings }, (_, idx) => (
                    <MdStarRate key={idx} />
                  ))}
                </div>
              </div>
            ))}
          </Carousel>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((n) => (
              <div key={n} className="bg-white p-4 rounded-xl shadow-sm">
                <Skeleton height="160px" />
                <Skeleton height="28px" className="mt-4" />
                <Skeleton height="20px" className="mt-2" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularMenu;
