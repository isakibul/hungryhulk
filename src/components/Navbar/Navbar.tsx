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
import { FiLogOut, FiShield, FiShoppingBag, FiUser } from "react-icons/fi";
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

        <nav className="hidden lg:flex items-center gap-7 h-full">
          {navContent.map((item, idx) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={idx}
                href={item.path}
                className={`relative h-full inline-flex items-center text-[14px] font-semibold tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "text-espresso"
                    : "text-espresso/60 hover:text-espresso"
                }`}
              >
                {item.title}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-yellow to-amber" />
                )}
              </Link>
            );
          })}
          {user && (
            <Link
              href="/orders"
              className={`relative h-full inline-flex items-center text-[14px] font-semibold tracking-wide transition-colors duration-200 ${
                pathname === "/orders"
                  ? "text-espresso"
                  : "text-espresso/60 hover:text-espresso"
              }`}
            >
              Orders
              {pathname === "/orders" && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-yellow to-amber" />
              )}
            </Link>
          )}
          {user?.role === "ADMIN" && (
            <Link
              href="/admin"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-bold transition-colors duration-200 ${
                pathname?.startsWith("/admin")
                  ? "bg-amber text-white shadow-sm"
                  : "bg-yellow/15 text-amber hover:bg-yellow/25"
              }`}
            >
              <FiShield className="text-sm" /> Admin
            </Link>
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/cart"
            aria-label="View shopping cart"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#e5ddd0] text-espresso hover:border-yellow hover:bg-[#fef7e6] hover:text-amber active:scale-95 transition-[background-color,border-color,color,transform] duration-200 shadow-[0_2px_8px_-2px_rgba(28,25,23,0.06)]"
          >
            <FiShoppingBag className="text-[18px] stroke-[2.2]" />
            {totalQuantity > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center rounded-full bg-amber text-white text-[10px] font-bold tabular-nums ring-2 ring-cream">
                {totalQuantity}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                href={user.role === "ADMIN" ? "/admin" : "/orders"}
                className="inline-flex items-center gap-2 h-10 px-3.5 rounded-xl bg-white border border-[#e5ddd0] text-xs font-semibold text-espresso hover:border-yellow hover:bg-[#fef7e6] transition-colors duration-200 shadow-[0_2px_8px_-2px_rgba(28,25,23,0.06)]"
              >
                <FiUser className="text-amber" />
                <span className="max-w-[110px] truncate">{user.name}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Sign out"
                title="Sign out"
                className="btn-icon w-10 h-10 text-base"
              >
                <FiLogOut />
              </button>
            </div>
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
            <li>
              <Link
                href="/orders"
                onClick={() => setNavOpen(false)}
                className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-display text-2xl font-bold transition-colors ${
                  pathname === "/orders"
                    ? "bg-white/10 text-yellow"
                    : "text-white/85 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>My Orders</span>
                {pathname === "/orders" && (
                  <span className="w-2 h-2 rounded-full bg-yellow" />
                )}
              </Link>
            </li>
          )}
          {user?.role === "ADMIN" && (
            <li>
              <Link
                href="/admin"
                onClick={() => setNavOpen(false)}
                className="flex items-center gap-2.5 px-4 py-3.5 rounded-xl font-display text-2xl font-bold text-yellow bg-yellow/10 hover:bg-yellow/15 transition-colors"
              >
                <FiShield className="text-xl" /> Admin Dashboard
              </Link>
            </li>
          )}
        </ul>

        <div className="pt-4 border-t border-white/10">
          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="w-full py-3.5 bg-white/10 text-white font-semibold text-sm rounded-xl hover:bg-white/20 transition-colors"
            >
              Sign Out ({user.name})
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
