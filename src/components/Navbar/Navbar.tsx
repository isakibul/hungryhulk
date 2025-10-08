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
import { FaShoppingBasket } from "react-icons/fa";
import { FiLogOut, FiShield, FiUser } from "react-icons/fi";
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
      if (window.innerWidth > 767) setNavOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolling
          ? "bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(28,25,23,0.12)] border-b border-black/[0.06]"
          : "bg-cream/85 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3.5">
        <Link href="/" className="flex items-center" aria-label="HungryHulk Home">
          <BrandLogo variant="dark" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 bg-white/90 ring-1 ring-inset ring-black/[0.07] rounded-full p-1.5 shadow-[0_4px_16px_-6px_rgba(28,25,23,0.08)]">
          {navContent.map((item, idx) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={idx}
                href={item.path}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "bg-espresso text-white shadow-sm"
                    : "text-espresso/70 hover:text-espresso hover:bg-cream"
                }`}
              >
                {item.title}
              </Link>
            );
          })}
          {user && (
            <Link
              href="/orders"
              className={`px-4 py-2 rounded-full text-[13px] font-semibold tracking-wide transition-colors duration-200 ${
                pathname === "/orders"
                  ? "bg-espresso text-white shadow-sm"
                  : "text-espresso/70 hover:text-espresso hover:bg-cream"
              }`}
            >
              Orders
            </Link>
          )}
          {user?.role === "ADMIN" && (
            <Link
              href="/admin"
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold tracking-wide transition-colors duration-200 ${
                pathname?.startsWith("/admin")
                  ? "bg-amber text-white shadow-sm"
                  : "text-amber hover:bg-yellow/15"
              }`}
            >
              <FiShield className="text-sm" /> Admin
            </Link>
          )}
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

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                href={user.role === "ADMIN" ? "/admin" : "/orders"}
                className="inline-flex items-center gap-2 py-2 px-3.5 rounded-full bg-white border border-black/10 text-xs font-semibold text-espresso hover:border-yellow transition"
              >
                <FiUser className="text-amber" />
                <span className="max-w-[110px] truncate">{user.name}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Sign out"
                title="Sign out"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-black/10 text-gray hover:text-espresso hover:border-espresso transition"
              >
                <FiLogOut className="text-base" />
              </button>
            </div>
          ) : (
            <Link href="/login">
              <button
                type="button"
                className="py-2.5 px-6 bg-espresso text-white text-sm font-semibold rounded-full shadow-sm hover:bg-amber hover:-translate-y-0.5 transition-[background-color,transform] duration-200"
              >
                Sign In
              </button>
            </Link>
          )}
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
            <BrandLogo variant="light" size="sm" />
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
            {user && (
              <li>
                <Link
                  href="/orders"
                  onClick={() => setNavOpen(false)}
                  className="font-display text-3xl font-bold text-white/80 hover:text-white transition"
                >
                  My Orders
                </Link>
              </li>
            )}
            {user?.role === "ADMIN" && (
              <li>
                <Link
                  href="/admin"
                  onClick={() => setNavOpen(false)}
                  className="font-display text-3xl font-bold text-yellow hover:opacity-90 transition"
                >
                  Admin Dashboard
                </Link>
              </li>
            )}
          </ul>

          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="w-full py-3.5 bg-white/15 text-white font-bold rounded-full hover:bg-white/25 transition"
            >
              Sign Out ({user.name})
            </button>
          ) : (
            <Link href="/login" onClick={() => setNavOpen(false)} className="w-full">
              <button
                type="button"
                className="w-full py-3.5 bg-yellow text-espresso font-bold rounded-full shadow-lg"
              >
                Sign In
              </button>
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
