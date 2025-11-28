"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { AppDispatch, RootState } from "../../store/store";
import { logout } from "../../store/authSlice";
import navContent from "./NavbarContext";
import BrandLogo from "../BrandLogo";
import ProfileDropdown from "./ProfileDropdown";
import { FiLogOut, FiPackage, FiShield, FiShoppingBag } from "react-icons/fi";
import { IoMdMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";

const Navbar = (): React.JSX.Element => {
  const [scrolling, setScrolling] = useState<boolean>(false);
  const [navOpen, setNavOpen] = useState<boolean>(false);
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const cart = useSelector((state: RootState) => state.allCart.cart);
  const { user } = useSelector((state: RootState) => state.auth);

  const totalQuantity = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);

  const handleLogout = () => {
    dispatch(logout());
    setNavOpen(false);
    toast.info("Signed out.");
    if (pathname?.startsWith("/admin") || pathname?.startsWith("/orders")) {
      router.push("/");
    }
  };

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
      if (window.innerWidth >= 1024) setNavOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolling
          ? "bg-white/90 backdrop-blur-xl border-[#e8e0d4] shadow-[0_8px_28px_-14px_rgba(28,25,23,0.14)]"
          : "bg-cream/85 backdrop-blur-md border-black/[0.05]"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 h-[74px]">
        <Link href="/" className="flex items-center" aria-label="HungryHulk Home">
          <BrandLogo variant="dark" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1.5">
          {navContent.map((item, idx) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={idx}
                href={item.path}
                className={`relative px-3.5 py-2 rounded-xl text-[14px] font-semibold tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "text-espresso bg-black/[0.04]"
                    : "text-espresso/65 hover:text-espresso hover:bg-black/[0.03]"
                }`}
              >
                {item.title}
                {isActive && (
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[2.5px] rounded-full bg-gradient-to-r from-[#d97706] to-[#9a3412]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/cart"
            aria-label="View shopping cart"
            title="Your Basket"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#e5ddd0] text-espresso hover:border-yellow hover:bg-[#fef7e6] hover:text-amber active:scale-95 transition-[background-color,border-color,color,transform] duration-200 shadow-[0_2px_8px_-2px_rgba(28,25,23,0.06)]"
          >
            <FiShoppingBag className="text-[18px] stroke-[2.2]" />
            {totalQuantity > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center rounded-full bg-amber text-white text-[10px] font-bold tabular-nums ring-2 ring-cream">
                {totalQuantity}
              </span>
            )}
          </Link>

          <span className="h-5 w-px bg-[#e5ddd0]" aria-hidden="true" />

          {user ? (
            <ProfileDropdown user={user} onLogout={handleLogout} />
          ) : (
            <Link href="/login" className="btn-primary h-10 py-0 px-5">
              Sign In
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2.5 lg:hidden">
          <Link
            href="/cart"
            aria-label="View shopping cart"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#e5ddd0] text-espresso active:scale-95 transition-transform"
          >
            <FiShoppingBag className="text-[18px] stroke-[2.2]" />
            {totalQuantity > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center rounded-full bg-amber text-white text-[10px] font-bold tabular-nums ring-2 ring-cream">
                {totalQuantity}
              </span>
            )}
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            className="btn-icon w-10 h-10 text-2xl"
            onClick={() => setNavOpen(true)}
          >
            <IoMdMenu />
          </button>
        </div>
      </div>
    </header>

    {navOpen && (
      <div className="fixed inset-0 z-[60] h-dvh w-screen bg-[#1c1917] text-white flex flex-col justify-between p-6 sm:p-8 overflow-y-auto">
        <div className="flex justify-between items-center pb-4 border-b border-white/10">
          <Link href="/" onClick={() => setNavOpen(false)} aria-label="HungryHulk Home">
            <BrandLogo variant="light" size="sm" />
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            className="w-10 h-10 inline-flex items-center justify-center text-2xl rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            onClick={() => setNavOpen(false)}
          >
            <IoClose />
          </button>
        </div>

        <ul className="flex flex-col gap-2 my-6">
          {navContent.map((item, idx) => {
            const isActive = pathname === item.path;
            return (
              <li key={idx}>
                <Link
                  href={item.path}
                  onClick={() => setNavOpen(false)}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-display text-2xl font-bold transition-colors ${
                    isActive
                      ? "bg-white/10 text-yellow"
                      : "text-white/85 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{item.title}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-yellow" />
                  )}
                </Link>
              </li>
            );
          })}
          {user && (
            <li className="pt-4 mt-2 border-t border-white/10">
              <div className="px-4 py-3 rounded-xl bg-white/5 mb-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-white truncate">
                    {user.name}
                  </p>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-yellow/20 text-yellow">
                    {user.role}
                  </span>
                </div>
                <p className="text-xs text-white/60 truncate mt-0.5">
                  {user.email}
                </p>
              </div>
              {user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  onClick={() => setNavOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-base font-semibold text-yellow hover:bg-white/5 transition-colors"
                >
                  <FiShield className="text-lg" /> Admin Dashboard
                </Link>
              )}
              <Link
                href="/orders"
                onClick={() => setNavOpen(false)}
                className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-base font-semibold text-white/85 hover:bg-white/5 hover:text-white transition-colors"
              >
                <FiPackage className="text-lg text-yellow" /> My Orders
              </Link>
            </li>
          )}
        </ul>

        <div className="pt-4 border-t border-white/10">
          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-white/10 text-white font-semibold text-sm rounded-xl hover:bg-red-500/20 hover:text-red-200 transition-colors"
            >
              <FiLogOut /> Sign Out
            </button>
          ) : (
            <Link
              href="/login"
              onClick={() => setNavOpen(false)}
              className="btn-accent w-full py-3.5"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    )}
    </>
  );
};

export default Navbar;
