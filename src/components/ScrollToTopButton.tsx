"use client";

import React, { useEffect, useState } from "react";
import { FaArrowTurnUp } from "react-icons/fa6";

const ScrollToTopButton = (): React.JSX.Element | null => {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-10 right-10 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-yellow text-white text-2xl shadow-md hover:opacity-90 transition"
    >
      <FaArrowTurnUp />
    </button>
  );
};

export default ScrollToTopButton;
