"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import navContent from "./NavbarContext";
import { FaShoppingBasket } from "react-icons/fa";
import { IoMdMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";

const Navbar = (): React.JSX.Element => {
  const [scrolling, setScrolling] = useState<boolean>(false);
  const [navOpen, setNavOpen] = useState<boolean>(false);
  const pathname = usePathname();
  const cart = useSelector((state: RootState) => state.allCart.cart);

  const totalQuantity = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);

  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "visible";
    return () => {
      document.body.style.overflow = "visible";
    };
  }, [navOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 767) setNavOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolling
          ? "bg-white/90 backdrop-blur-lg shadow-soft border-b border-black/5"
          : "bg-cream/90 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/" className="flex items-center gap-2 group">
          <img
            className="w-36 md:w-40 transition-transform duration-200 group-hover:scale-[1.02]"
            src="/assets/images/site-logo.png"
            alt="HungryHulk logo"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 bg-white/80 border border-black/5 rounded-full px-2 py-1.5 shadow-sm">
          {navContent.map((item, idx) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={idx}
                href={item.path}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-espresso text-white shadow-sm"
                    : "text-gray hover:text-espresso hover:bg-cream"
                }`}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/cart" aria-label="View shopping cart">
            <button
              type="button"
              className="relative flex items-center justify-center w-11 h-11 rounded-full bg-white border border-black/10 text-espresso hover:border-yellow hover:bg-yellow/15 transition duration-200 shadow-sm"
            >
              <FaShoppingBasket className="text-lg" />
              <span className="absolute -top-1 -right-1 bg-yellow text-espresso text-[11px] font-bold min-w-[20px] h-[20px] flex items-center justify-center rounded-full px-1 shadow">
                {totalQuantity}
              </span>
            </button>
          </Link>
          <Link href="/contact">
            <button
              type="button"
              className="py-2.5 px-6 bg-espresso text-white text-sm font-semibold rounded-full shadow-sm hover:bg-amber hover:-translate-y-0.5 transition-all duration-200"
            >
              Reserve Table
            </button>
          </Link>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <Link href="/cart" aria-label="View shopping cart">
            <button
              type="button"
              className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white border border-black/10 text-espresso"
            >
              <FaShoppingBasket />
              <span className="absolute -top-1 -right-1 bg-yellow text-espresso text-[10px] font-bold min-w-[18px] h-[18px] flex items-center justify-center rounded-full px-1">
                {totalQuantity}
              </span>
            </button>
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            className="text-2xl text-espresso bg-white border border-black/10 p-2 rounded-full hover:bg-yellow/20 transition"
            onClick={() => setNavOpen(true)}
          >
            <IoMdMenu />
          </button>
        </div>
      </div>

      {navOpen && (
        <div className="fixed inset-0 bg-espresso/95 backdrop-blur-lg z-50 flex flex-col justify-between p-8 text-white">
          <div className="flex justify-between items-center">
            <span className="font-display text-2xl font-bold text-yellow">HungryHulk</span>
            <button
              type="button"
              aria-label="Close menu"
              className="text-3xl p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
              onClick={() => setNavOpen(false)}
            >
              <IoClose />
            </button>
          </div>

          <ul className="flex flex-col gap-5 text-center">
            {navContent.map((item, idx) => (
              <li key={idx}>
                <Link
                  href={item.path}
                  onClick={() => setNavOpen(false)}
                  className={`font-display text-3xl font-bold transition ${
                    pathname === item.path ? "text-yellow" : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>

          <Link href="/contact" onClick={() => setNavOpen(false)} className="w-full">
            <button
              type="button"
              className="w-full py-3.5 bg-yellow text-espresso font-bold rounded-full shadow-lg"
            >
              Reserve a Table
            </button>
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
