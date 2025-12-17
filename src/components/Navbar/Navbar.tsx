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
import {
  FiBookOpen,
  FiCalendar,
  FiChevronRight,
  FiFileText,
  FiHome,
  FiInfo,
  FiLogOut,
  FiMail,
  FiPackage,
  FiShield,
  FiShoppingBag,
} from "react-icons/fi";
import { IoMdMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";

const navIcons: Record<string, React.JSX.Element> = {
  "/": <FiHome />,
  "/menu": <FiBookOpen />,
  "/reserve": <FiCalendar />,
  "/about": <FiInfo />,
  "/blogs": <FiFileText />,
  "/contact": <FiMail />,
};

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
                    ? "text-espresso"
                    : "text-espresso/65 hover:text-espresso"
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
      <div className="fixed inset-0 z-[60] flex justify-end">
        <div
          className="fixed inset-0 bg-espresso/45 backdrop-blur-sm"
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />

        <aside className="relative z-10 h-dvh w-[84%] max-w-[330px] bg-cream text-espresso shadow-2xl border-l border-[#e8e0d4] flex flex-col justify-between p-5 overflow-y-auto">
          <div>
            <div className="flex justify-between items-center pb-4 border-b border-black/[0.07]">
              <Link
                href="/"
                onClick={() => setNavOpen(false)}
                aria-label="HungryHulk Home"
              >
                <BrandLogo variant="dark" size="sm" />
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                className="btn-icon w-9 h-9 text-xl"
                onClick={() => setNavOpen(false)}
              >
                <IoClose />
              </button>
            </div>

            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray px-3 mt-5 mb-2">
              Navigation
            </p>
            <ul className="space-y-1">
              {navContent.map((item, idx) => {
                const isActive = pathname === item.path;
                return (
                  <li key={idx}>
                    <Link
                      href={item.path}
                      onClick={() => setNavOpen(false)}
                      className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-white text-espresso shadow-sm ring-1 ring-inset ring-black/[0.06]"
                          : "text-espresso/75 hover:bg-white/70 hover:text-espresso"
                      }`}
                    >
                      <span className="inline-flex items-center gap-3">
                        <span
                          className={`text-base ${
                            isActive ? "text-amber" : "text-gray group-hover:text-amber"
                          }`}
                        >
                          {navIcons[item.path] || <FiHome />}
                        </span>
                        <span>{item.title}</span>
                      </span>
                      {isActive ? (
                        <span className="w-1.5 h-5 rounded-full bg-gradient-to-b from-[#d97706] to-[#9a3412]" />
                      ) : (
                        <FiChevronRight className="text-xs text-gray/60" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {user && (
              <div className="mt-5 pt-4 border-t border-black/[0.07]">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray px-3 mb-2">
                  Account
                </p>
                <div className="bg-white rounded-2xl p-3 border border-[#e8e0d4] mb-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-espresso truncate">
                      {user.name}
                    </p>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-espresso text-yellow shrink-0">
                      {user.role}
                    </span>
                  </div>
                  <p className="text-xs text-gray truncate mt-0.5">
                    {user.email}
                  </p>
                </div>

                <div className="space-y-1">
                  {user.role === "ADMIN" && (
                    <Link
                      href="/admin"
                      onClick={() => setNavOpen(false)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        pathname?.startsWith("/admin")
                          ? "bg-amber/10 text-amber"
                          : "text-espresso hover:bg-white/70"
                      }`}
                    >
                      <span className="inline-flex items-center gap-3">
                        <FiShield className="text-base text-amber" />
                        Admin Dashboard
                      </span>
                      <FiChevronRight className="text-xs text-gray/60" />
                    </Link>
                  )}
                  <Link
                    href="/orders"
                    onClick={() => setNavOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      pathname === "/orders"
                        ? "bg-amber/10 text-amber"
                        : "text-espresso hover:bg-white/70"
                    }`}
                  >
                    <span className="inline-flex items-center gap-3">
                      <FiPackage className="text-base text-amber" />
                      My Orders
                    </span>
                    <FiChevronRight className="text-xs text-gray/60" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 mt-5 border-t border-black/[0.07]">
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white border border-red-200 text-red-600 font-semibold text-sm hover:bg-red-50 transition-colors"
              >
                <FiLogOut /> Sign Out
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setNavOpen(false)}
                className="btn-primary w-full py-3"
              >
                Sign In
              </Link>
            )}
          </div>
        </aside>
      </div>
    )}
    </>
  );
};

export default Navbar;
