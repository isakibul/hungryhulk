import React from "react";
import Link from "next/link";

export default function NotFoundPage(): React.JSX.Element {
  return (
    <section className="max-w-lg mx-auto py-24 px-6 text-center min-h-[65vh] flex items-center">
      <div className="w-full bg-white rounded-3xl shadow-soft border border-black/5 p-10">
        <p className="font-display text-6xl font-bold text-amber mb-2">404</p>
        <h1 className="font-display text-2xl font-bold text-espresso mb-2">
          Page Not Found
        </h1>
        <p className="text-sm text-gray mb-7">
          The page you are looking for doesn&apos;t exist or may have been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary px-6">
            Go Home
          </Link>
          <Link href="/menu" className="btn-secondary px-6">
            Browse Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
