import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  size?: "sm" | "md";
}

const BrandLogo = ({
  variant = "dark",
  showTagline = true,
  size = "md",
}: BrandLogoProps): React.JSX.Element => {
  const isLight = variant === "light";
  const iconBox = size === "sm" ? "w-9 h-9" : "w-10 h-10";
  const titleSize = size === "sm" ? "text-xl" : "text-2xl";

  return (
    <span className="inline-flex items-center gap-3 select-none group">
      <span
        className={`${iconBox} relative flex items-center justify-center rounded-2xl shadow-sm transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? "bg-yellow text-espresso ring-2 ring-yellow/30"
            : "bg-espresso text-yellow ring-2 ring-yellow/25"
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          aria-hidden="true"
        >
          {/* Cloche handle */}
          <circle cx="20" cy="11" r="2.2" fill="currentColor" />
          {/* Cloche dome */}
          <path
            d="M8.5 25.5C8.5 19.15 13.65 14 20 14C26.35 14 31.5 19.15 31.5 25.5H8.5Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle culinary highlight arc */}
          <path
            d="M13.5 21.5C14.5 18.8 16.9 17.2 19.8 17.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Serving platter base */}
          <path
            d="M6 28.5H34"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Steam wisps */}
          <path
            d="M15.5 7.5C15.5 6.3 16.3 5.5 16.3 4.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M24.5 7.5C24.5 6.3 25.3 5.5 25.3 4.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display ${titleSize} font-bold tracking-tight ${
            isLight ? "text-white" : "text-espresso"
          }`}
        >
          Hungry
          <span className={isLight ? "text-yellow" : "text-amber"}>Hulk</span>
        </span>
        {showTagline && (
          <span
            className={`text-[9px] font-bold uppercase tracking-[0.24em] mt-1 ${
              isLight ? "text-white/55" : "text-gray"
            }`}
          >
            Craft Kitchen
          </span>
        )}
      </span>
    </span>
  );
};

export default BrandLogo;
