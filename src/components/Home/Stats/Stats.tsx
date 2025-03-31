import React from "react";
import { IoFastFoodOutline, IoTimeOutline, IoRibbonOutline, IoPeopleOutline } from "react-icons/io5";

const highlights = [
  { icon: <IoFastFoodOutline />, value: "50+", label: "Artisan Dishes" },
  { icon: <IoRibbonOutline />, value: "4.9★", label: "Guest Rating" },
  { icon: <IoTimeOutline />, value: "30 min", label: "Express Delivery" },
  { icon: <IoPeopleOutline />, value: "10k+", label: "Happy Diners" },
];

const Stats = (): React.JSX.Element => {
  return (
    <section className="max-w-7xl mx-auto px-6 my-8">
      <div className="bg-espresso text-white rounded-3xl p-8 md:p-10 shadow-elevated grid grid-cols-2 lg:grid-cols-4 gap-8">
        {highlights.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-yellow/15 text-yellow flex items-center justify-center text-2xl shrink-0">
              {item.icon}
            </div>
            <div>
              <p className="font-display text-2xl md:text-3xl font-bold text-white">
                {item.value}
              </p>
              <p className="text-xs text-white/60 font-medium">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
