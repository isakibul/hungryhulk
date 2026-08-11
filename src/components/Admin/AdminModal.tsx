"use client";

import React, { ReactNode, useEffect } from "react";
import { FiX } from "react-icons/fi";

interface AdminModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  maxWidthClass?: string;
}

export default function AdminModal({
  open,
  title,
  subtitle,
  onClose,
  children,
  maxWidthClass = "max-w-xl",
}: AdminModalProps): React.JSX.Element | null {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
    >
      <div
        className="fixed inset-0 bg-espresso/55 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`animate-dropdown relative z-10 w-full ${maxWidthClass} max-h-[90vh] flex flex-col bg-white rounded-3xl shadow-2xl border border-[#e8e0d4] overflow-hidden`}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-black/[0.06] bg-cream/60">
          <div>
            <h3
              id="admin-modal-title"
              className="font-display text-xl font-bold text-espresso"
            >
              {title}
            </h3>
            {subtitle && <p className="text-xs text-gray mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="btn-icon w-9 h-9 text-lg shrink-0"
          >
            <FiX />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
