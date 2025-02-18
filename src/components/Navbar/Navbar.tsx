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
    const handleScroll = () => setScrolling(window.scrollY > 10);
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
    <nav
      className={`font-rubik z-30 transition-all duration-300 ${
        scrolling
          ? "bg-white/95 backdrop-blur-md shadow-md fixed top-0 left-0 right-0"
          : "bg-stone"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto flex justify-between items-center px-6 transition-all duration-300 ${
          scrolling ? "py-3" : "py-5"
        }`}
      >
        <Link href="/" className="flex items-center">
          <img className="w-40 md:w-44" src="/assets/images/site-logo.png" alt="HungryHulk logo" />
        </Link>

        <div className="md:hidden">
          <button
            type="button"
            aria-label="Open menu"
            className="text-2xl text-amber border border-yellow p-2.5 rounded-full hover:bg-yellow hover:text-black transition duration-300"
            onClick={() => setNavOpen(!navOpen)}
          >
            <IoMdMenu />
          </button>
        </div>

        <div className="hidden md:flex gap-6 items-center">
          <ul className="hidden lg:flex gap-8 mr-4 text-lg font-semibold">
            {navContent.map((item, idx) => {
              const isActive = pathname === item.path;
              return (
                <li key={idx}>
                  <Link
                    href={item.path}
                    className={`pb-1 transition duration-200 ${
                      isActive
                        ? "text-amber border-b-2 border-yellow"
                        : "text-gray hover:text-black"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/cart" aria-label="View shopping cart">
            <button
              type="button"
              className="relative p-3 text-xl text-amber border-2 border-yellow rounded-full hover:bg-yellow hover:text-black transition duration-200"
            >
              <FaShoppingBasket />
              <span className="absolute text-xs font-bold -top-1.5 -right-1.5 bg-amber text-white min-w-[22px] h-[22px] flex items-center justify-center rounded-full px-1 shadow">
                {totalQuantity}
              </span>
            </button>
          </Link>
          <Link href="/contact">
            <button
              type="button"
              className="py-2.5 px-6 bg-yellow text-black font-semibold rounded-full shadow-sm hover:shadow-md hover:opacity-95 transition duration-200"
            >
              Reserve Table
            </button>
          </Link>
        </div>
      </div>

      {navOpen && (
        <div className="text-2xl flex flex-col gap-8 justify-center items-center text-center fixed inset-0 bg-white/95 backdrop-blur-md z-50">
          <ul className="flex flex-col gap-6 text-xl font-semibold">
            {navContent.map((item, idx) => (
              <li key={idx}>
                <Link
                  href={item.path}
                  onClick={() => setNavOpen(false)}
                  className={`transition duration-200 ${
                    pathname === item.path ? "text-amber underline decoration-yellow underline-offset-4" : "text-gray hover:text-black"
                  }`}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/cart" onClick={() => setNavOpen(false)}>
            <button
              type="button"
              className="relative p-3.5 text-2xl text-amber border-2 border-yellow rounded-full hover:bg-yellow hover:text-black transition"
            >
              <FaShoppingBasket />
              <span className="absolute text-xs font-bold -top-1.5 -right-1.5 bg-amber text-white min-w-[22px] h-[22px] flex items-center justify-center rounded-full px-1">
                {totalQuantity}
              </span>
            </button>
          </Link>
          <Link href="/contact" onClick={() => setNavOpen(false)}>
            <button
              type="button"
              className="py-3 px-8 bg-yellow text-lg font-semibold text-black rounded-full shadow"
            >
              Reserve Table
            </button>
          </Link>

          <button
            type="button"
            aria-label="Close menu"
            className="text-3xl p-2 rounded-full border border-gray/30 hover:bg-stone transition"
            onClick={() => setNavOpen(false)}
          >
            <IoClose />
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
