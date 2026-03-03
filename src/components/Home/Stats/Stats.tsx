import React from "react";
import Link from "next/link";
import {
  IoCheckmarkCircleOutline,
  IoFastFoodOutline,
  IoPeopleOutline,
  IoRibbonOutline,
  IoTimeOutline,
} from "react-icons/io5";

const highlights = [
  {
    icon: <IoFastFoodOutline />,
    value: "50+",
    label: "Artisan Dishes",
    detail: "Freshly cooked to order daily",
  },
  {
    icon: <IoRibbonOutline />,
    value: "4.9★",
    label: "Guest Rating",
    detail: "From 2,400+ verified reviews",
  },
  {
    icon: <IoTimeOutline />,
    value: "30 min",
    label: "Express Delivery",
    detail: "Hot & sealed at your doorstep",
  },
  {
    icon: <IoPeopleOutline />,
    value: "10k+",
    label: "Happy Diners",
    detail: "Dine-in & online regulars",
  },
];

const guarantees = [
  "100% Locally Sourced Produce",
  "Chef-Crafted Spice Blends",
  "Free Direct Doorstep Delivery",
];

const Stats = (): React.JSX.Element => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 my-10">
      <div className="relative overflow-hidden bg-espresso text-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-elevated border border-white/[0.06]">
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-yellow/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-yellow">
              Kitchen Highlights
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
              Crafted with Care, Delivered with Speed
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-white/80 bg-white/[0.07] border border-white/10 px-3.5 py-1.5 rounded-full whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Open Daily · 10 AM – 11 PM
            </span>
            <Link
              href="/reserve"
              className="text-xs font-semibold text-yellow hover:underline whitespace-nowrap"
            >
              Book a table →
            </Link>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.08] rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 transition-colors duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-yellow/15 text-yellow flex items-center justify-center text-xl shrink-0">
                {item.icon}
              </div>
              <div className="min-w-0">
                <p className="font-display text-2xl sm:text-3xl font-bold text-white whitespace-nowrap leading-none">
                  {item.value}
                </p>
                <p className="text-sm text-white/90 font-semibold mt-1.5 whitespace-nowrap">
                  {item.label}
                </p>
                <p className="text-xs text-white/55 mt-0.5 leading-snug">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/70">
          {guarantees.map((text) => (
            <span key={text} className="inline-flex items-center gap-2">
              <IoCheckmarkCircleOutline className="text-yellow text-base shrink-0" />
              <span>{text}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
