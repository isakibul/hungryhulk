import React from "react";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";

const Reservation = (): React.JSX.Element => {
  return (
    <section className="max-w-7xl mx-auto px-6 my-24">
      <div className="relative rounded-3xl overflow-hidden shadow-elevated min-h-[460px] flex items-center justify-center">
        <video
          src="/assets/images/reservation/reservation-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="object-cover w-full h-full absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/75 to-espresso/60 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-2xl mx-auto px-6 py-16 text-center text-white">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-yellow bg-white/10 border border-white/15 px-4 py-1.5 rounded-full mb-5">
            Table Reservations
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5">
            Planning Dinner Tonight? Reserve Your Table!
          </h2>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8">
            Skip the wait and enjoy curated seasonal menus, cozy ambiance, and attentive hospitality with instant table booking.
          </p>
          <Link href="/contact">
            <button
              type="button"
              className="inline-flex items-center gap-2.5 py-3.5 px-10 text-sm font-bold bg-yellow text-espresso rounded-full shadow-lg hover:bg-white transition duration-200"
            >
              Make a Reservation <FaArrowRightLong />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
