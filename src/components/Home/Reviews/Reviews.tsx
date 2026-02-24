"use client";

import React from "react";
import Marquee from "react-fast-marquee";
import { FaQuoteLeft, FaStar } from "react-icons/fa6";
import useReview from "../../../hooks/useReview";
import SectionHeading from "../../SectionHeading";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const Reviews = (): React.JSX.Element => {
  const reviews = useReview();

  return (
    <section className="py-12">
      <div className="px-6 mb-12">
        <SectionHeading
          eyebrow="Guest Reviews"
          title="Loved by Food Enthusiasts"
          subtitle="Explore the culinary delights of HungryHulk through the voices of our regular diners."
        />
      </div>

      {reviews.length !== 0 ? (
        <Marquee pauseOnHover={true} speed={36} gradient={false}>
          <div className="flex gap-6 mr-6 py-4">
            {reviews.map((review, idx) => (
              <div
                key={review._id || idx}
                className="w-[300px] md:w-[350px] bg-white rounded-2xl p-6 shadow-soft border border-black/5 hover:shadow-elevated transition duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <FaQuoteLeft className="text-2xl text-yellow/60" />
                    <div className="flex gap-0.5 text-yellow text-xs">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <FaStar key={s} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray leading-relaxed">
                    &ldquo;{review.review}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 mt-6 pt-4 border-t border-black/5">
                  <img
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-yellow/40"
                    src={review.clientImageUrl}
                    alt={review.name}
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <p className="font-display text-base font-bold text-espresso">
                      {review.name}
                    </p>
                    <p className="text-xs text-gray">Verified Diner</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Marquee>
      ) : (
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[0, 1, 2].map((n) => (
            <div key={n} className="bg-white p-6 rounded-2xl shadow-soft border border-black/5">
              <Skeleton count={3} />
              <div className="flex items-center gap-3 mt-5">
                <Skeleton circle width={44} height={44} />
                <Skeleton width={120} height={18} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Reviews;
