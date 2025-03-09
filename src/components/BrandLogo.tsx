import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
}

const BrandLogo = ({
  variant = "dark",
  size = "md",
}: BrandLogoProps): React.JSX.Element => {
  const isLight = variant === "light";
  const iconBox = size === "sm" ? "w-10 h-10" : "w-11 h-11";
  const svgSize = size === "sm" ? "w-6 h-6" : "w-7 h-7";

  return (
    <span
      className={`${iconBox} relative inline-flex items-center justify-center rounded-2xl shadow-sm select-none transition-transform duration-300 hover:scale-105 ${
        isLight
          ? "bg-yellow text-espresso ring-2 ring-yellow/30"
          : "bg-espresso text-yellow ring-2 ring-yellow/25"
      }`}
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={svgSize}
        aria-hidden="true"
      >
        <circle cx="20" cy="11" r="2.2" fill="currentColor" />
        <path
          d="M8.5 25.5C8.5 19.15 13.65 14 20 14C26.35 14 31.5 19.15 31.5 25.5H8.5Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.5 21.5C14.5 18.8 16.9 17.2 19.8 17.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M6 28.5H34"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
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
  );
};

export default BrandLogo;
