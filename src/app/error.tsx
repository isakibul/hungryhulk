"use client";

import React, { useEffect } from "react";
import Link from "next/link";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({
  error,
  reset,
}: ErrorPageProps): React.JSX.Element {
  useEffect(() => {
    console.error("Unhandled application error:", error);
  }, [error]);

  return (
    <section className="max-w-lg mx-auto py-24 px-6 text-center min-h-[65vh] flex items-center">
      <div className="w-full bg-white rounded-3xl shadow-soft border border-black/5 p-10">
        <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber bg-yellow/15 px-3.5 py-1 rounded-full mb-4">
          Something Went Wrong
        </span>
        <h1 className="font-display text-3xl font-bold text-espresso mb-3">
          We hit an unexpected kitchen hiccup
        </h1>
        <p className="text-sm text-gray mb-7">
          Please try again or return to the homepage while we sort things out.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-primary px-6"
          >
            Try Again
          </button>
          <Link href="/" className="btn-secondary px-6">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
