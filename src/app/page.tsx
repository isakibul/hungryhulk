import React from "react";
import Hero from "../components/Home/Hero/Hero";
import Stats from "../components/Home/Stats/Stats";
import PopularMenu from "../components/Home/PopularMenu/PopularMenu";
import About from "../components/Home/About/About";
import MobileApp from "../components/Home/MobileApp/MobileApp";
import Reservation from "../components/Home/Reservation/Reservation";
import Reviews from "../components/Home/Reviews/Reviews";

export default function HomePage(): React.JSX.Element {
  return (
    <div className="bg-cream">
      <Hero />
      <Stats />
      <PopularMenu />
      <About />
      <Reviews />
      <Reservation />
      <MobileApp />
    </div>
  );
}
