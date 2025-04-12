import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "../../components/SectionHeading";

export const metadata: Metadata = {
  title: "About | HungryHulk",
};

const values = [
  {
    title: "Farm-to-Table Freshness",
    desc: "We partner with local growers every morning so every plate bursts with peak-season flavor.",
  },
  {
    title: "Crafted by Passionate Chefs",
    desc: "Our culinary team blends global inspiration with comforting classics perfected over years.",
  },
  {
    title: "Warm Hospitality",
    desc: "Whether dining in or ordering home, every guest receives attentive, memorable service.",
  },
];

export default function AboutPage(): React.JSX.Element {
  return (
    <div className="bg-cream py-16 px-6">
      <div className="max-w-6xl mx-auto space-y-20">
        <SectionHeading
          eyebrow="Our Story"
          title="We Craft More Than You Expect"
          subtitle="Located in the heart of the city, HungryHulk brings together vibrant global flavors, artisanal ingredients, and an unforgettable dining atmosphere."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-3xl p-8 md:p-12 shadow-soft border border-black/5">
          <div className="lg:col-span-6 overflow-hidden rounded-2xl">
            <img
              src="/assets/images/about-page/serve.jpg"
              alt="Serving freshly prepared dishes"
              className="w-full h-80 object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-4 text-sm md:text-base text-gray leading-relaxed">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-espresso">
              A Symphony of Bold Flavors
            </h3>
            <p>
              From the moment you step through our doors, the aroma of freshly ground spices and hearth-baked bread sets the tone for a memorable culinary journey.
            </p>
            <p>
              Diversity is our strength—whether you crave comforting classics or adventurous chef specials, our menu caters to every palate with uncompromising quality.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-7 shadow-soft border border-black/5 hover:shadow-elevated transition"
            >
              <span className="font-display text-3xl font-bold text-yellow">
                0{idx + 1}
              </span>
              <h3 className="font-display text-xl font-bold text-espresso mt-3 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-3xl p-8 md:p-12 shadow-soft border border-black/5">
          <div className="lg:col-span-6 space-y-4 text-sm md:text-base text-gray leading-relaxed order-2 lg:order-1">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-espresso">
              Our Heritage &amp; Community
            </h3>
            <p>
              HungryHulk started with a simple belief: extraordinary food should be welcoming, honest, and shared with joy. Over the years, we have grown alongside the local makers and partners who make every service possible.
            </p>
            <ul className="space-y-1.5 text-xs md:text-sm text-espresso/80 pt-2">
              <li>• CulinaryCanvas Creations &amp; Bistro — Epicurean Avenue</li>
              <li>• Catoe &amp; Son Plumbing • Flameguard Fire Equipment</li>
              <li>• SavorySculpture Gastronomique — Gourmet Grove Street</li>
            </ul>
            <div className="pt-4">
              <Link href="/menu">
                <button
                  type="button"
                  className="py-3 px-7 rounded-full bg-espresso text-white text-sm font-semibold hover:bg-amber transition"
                >
                  Explore Our Menu
                </button>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 overflow-hidden rounded-2xl order-1 lg:order-2">
            <img
              src="/assets/images/about-page/restaurant.jpg"
              alt="HungryHulk dining space"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
