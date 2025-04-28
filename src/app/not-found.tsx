import React from "react";
import Link from "next/link";

export default function NotFound(): React.JSX.Element {
  return (
    <section className="min-h-[65vh] flex items-center justify-center px-6 py-20 bg-cream">
      <div className="bg-white rounded-3xl shadow-soft border border-black/5 p-12 text-center max-w-md w-full">
        <p className="font-display text-6xl font-bold text-yellow mb-3">404</p>
        <h1 className="font-display text-2xl font-bold text-espresso mb-3">
          Page Not Found
        </h1>
        <p className="text-sm text-gray mb-8">
          Looks like this dish isn&apos;t on our menu. Let&apos;s get you back to the kitchen.
        </p>
        <Link href="/">
          <button
            type="button"
            className="py-3 px-8 rounded-full bg-espresso text-white text-sm font-semibold hover:bg-amber transition"
          >
            Back to Home
          </button>
        </Link>
      </div>
    </section>
  );
}
