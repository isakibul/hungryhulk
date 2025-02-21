"use client";

import React from "react";
import Marquee from "react-fast-marquee";
import useReview from "../../../hooks/useReview";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const Reviews = (): React.JSX.Element => {
  const reviews = useReview();

  return (
    <section className="font-rubik py-10">
      <div className="text-center mx-6 flex flex-col items-center">
        <p className="text-xs uppercase tracking-widest font-semibold text-amber mb-2">
          Testimonials
        </p>
        <h2 className="text-3xl lg:text-5xl font-righteous font-bold mb-3">
          What Clients Say
        </h2>
        <p className="mb-10 text-xs md:text-sm xl:text-base md:w-2/4 text-gray">
          Explore the diverse culinary delights at HungryHulk through the lens of satisfied patrons. From mouthwatering burgers and sushi to tantalizing vegetarian options, each review captures the essence of a memorable dining experience.
        </p>
      </div>
      <div>
        {reviews.length !== 0 ? (
          <Marquee pauseOnHover={true} speed={40}>
            <div className="flex gap-6 mr-6 py-4">
              {reviews.map((review, idx) => (
                <div
                  key={review._id || idx}
                  className="text-center w-[260px] md:w-[320px] bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden flex flex-col"
                >
                  <img
                    className="w-full h-44 object-cover"
                    src={review.clientImageUrl}
                    alt={review.name}
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <p className="text-xl font-righteous font-bold text-black">{review.name}</p>
                    <p className="text-xs md:text-sm text-gray mt-3 leading-relaxed">
                      &ldquo;{review.review}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Marquee>
        ) : (
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((n) => (
              <div key={n} className="bg-white p-4 rounded-xl shadow-sm">
                <Skeleton height="160px" />
                <Skeleton height="24px" className="mt-4" />
                <Skeleton count={3} className="mt-2" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Reviews;
