"use client";

import React, { useEffect, useState } from "react";
import { FaArrowTurnUp } from "react-icons/fa6";

const ScrollToTopButton = (): React.JSX.Element | null => {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-8 right-8 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-espresso text-yellow text-lg shadow-elevated border border-yellow/40 hover:bg-yellow hover:text-espresso hover:-translate-y-1 transition-[background-color,color,transform] duration-200"
    >
      <FaArrowTurnUp />
    </button>
  );
};

export default ScrollToTopButton;
