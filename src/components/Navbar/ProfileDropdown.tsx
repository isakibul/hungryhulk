"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiChevronDown,
  FiChevronRight,
  FiLogOut,
  FiPackage,
  FiShield,
} from "react-icons/fi";
import { AuthUser } from "../../store/authSlice";

interface ProfileDropdownProps {
  user: AuthUser;
  onLogout: () => void;
}

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const ProfileDropdown = ({
  user,
  onLogout,
}: ProfileDropdownProps): React.JSX.Element => {
  const [open, setOpen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const firstName = user.name.trim().split(/\s+/)[0] || user.name;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`inline-flex items-center gap-2.5 h-10 pl-1.5 pr-3 rounded-xl bg-white border transition-colors duration-200 shadow-[0_2px_8px_-2px_rgba(28,25,23,0.06)] ${
          open
            ? "border-yellow bg-[#fef7e6]"
            : "border-[#e5ddd0] hover:border-yellow hover:bg-[#fef7e6]"
        }`}
      >
        <span className="relative w-7 h-7 rounded-lg bg-gradient-to-br from-[#2c2724] to-[#171412] text-yellow text-[11px] font-bold inline-flex items-center justify-center shrink-0 ring-1 ring-yellow/30">
          {getInitials(user.name)}
          <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white" />
        </span>
        <span className="text-xs font-semibold text-espresso max-w-[96px] truncate">
          {firstName}
        </span>
        <FiChevronDown
          className={`text-sm text-gray transition-transform duration-200 ${
            open ? "rotate-180 text-espresso" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="animate-dropdown absolute right-0 mt-2.5 w-64 rounded-2xl bg-white border border-[#e8e0d4] shadow-[0_24px_48px_-12px_rgba(28,25,23,0.2)] p-2 z-50"
        >
          <div className="px-3 py-2.5 mb-1 border-b border-black/5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-espresso truncate">
                {user.name}
              </p>
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md shrink-0 ${
                  user.role === "ADMIN"
                    ? "bg-espresso text-yellow"
                    : "bg-cream text-gray"
                }`}
              >
                {user.role}
              </span>
            </div>
            <p className="text-xs text-gray truncate mt-0.5">{user.email}</p>
          </div>

          <div className="space-y-0.5">
            {user.role === "ADMIN" && (
              <Link
                href="/admin"
                role="menuitem"
                onClick={() => setOpen(false)}
                className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  pathname?.startsWith("/admin")
                    ? "bg-amber/10 text-amber"
                    : "text-espresso hover:bg-cream"
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <FiShield className="text-base text-amber" />
                  Admin Dashboard
                </span>
                <FiChevronRight className="text-xs text-gray opacity-60 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            )}

            <Link
              href="/orders"
              role="menuitem"
              onClick={() => setOpen(false)}
              className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                pathname === "/orders"
                  ? "bg-amber/10 text-amber"
                  : "text-espresso hover:bg-cream"
              }`}
            >
              <span className="inline-flex items-center gap-2.5">
                <FiPackage className="text-base text-amber" />
                My Orders
              </span>
              <FiChevronRight className="text-xs text-gray opacity-60 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="mt-1.5 pt-1.5 border-t border-black/5">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onLogout();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
            >
              <FiLogOut className="text-base" />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
