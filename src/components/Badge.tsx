import React, { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "accent" | "dark" | "subtle";
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  accent: "bg-yellow/20 text-amber border border-yellow/30",
  dark: "bg-espresso text-white",
  subtle: "bg-white/90 text-espresso border border-black/10",
};

const Badge = ({ children, variant = "accent" }: BadgeProps): React.JSX.Element => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
};

export default Badge;
