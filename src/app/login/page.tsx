"use client";

import React, { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import axios from "axios";
import api from "../../lib/api";
import { AuthUser, setCredentials } from "../../store/authSlice";
import { AppDispatch, RootState } from "../../store/store";
import BrandLogo from "../../components/BrandLogo";
import { FiShield, FiUser } from "react-icons/fi";

const DEMO_ACCOUNTS = [
  {
    label: "Admin",
    email: "admin@hungryhulk.kitchen",
    password: "Admin@12345",
    icon: <FiShield />,
  },
  {
    label: "Customer",
    email: "customer@hungryhulk.kitchen",
    password: "Customer@12345",
    icon: <FiUser />,
  },
];

export default function LoginPage(): React.JSX.Element {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { user, hydrated } = useSelector((state: RootState) => state.auth);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (hydrated && user) {
      router.replace(user.role === "ADMIN" ? "/admin" : "/");
    }
  }, [hydrated, user, router]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error("Please enter both email and password.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.post<{
        message?: string;
        data: { token: string; user: AuthUser };
      }>("/api/auth/login", {
        email: email.trim(),
        password,
      });

      const { token, user: loggedInUser } = response.data.data;
      dispatch(setCredentials({ token, user: loggedInUser }));
      toast.success(`Welcome back, ${loggedInUser.name}!`);
      router.push(loggedInUser.role === "ADMIN" ? "/admin" : "/");
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? (error.response?.data as { message?: string } | undefined)?.message ||
          "Invalid email or password."
        : "Unable to sign in right now.";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-md mx-auto py-16 px-6 min-h-[70vh] flex items-center">
      <div className="w-full bg-white rounded-3xl shadow-soft border border-black/5 p-8 md:p-10">
        <div className="flex flex-col items-center text-center mb-8">
          <BrandLogo variant="dark" />
          <h1 className="font-display text-3xl font-bold text-espresso mt-4">
            Welcome Back
          </h1>
          <p className="text-sm text-gray mt-1">
            Sign in to track orders, reserve tables, or manage the kitchen.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5"
            >
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full py-3.5 mt-2"
          >
            {submitting ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-black/5 text-center text-xs text-gray space-y-4">
          <p>
            New to HungryHulk?{" "}
            <Link
              href="/register"
              className="font-semibold text-amber hover:underline"
            >
              Create an account
            </Link>
          </p>

          <div className="bg-cream/80 border border-[#e8e0d4] rounded-2xl p-3.5 text-left">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray mb-2.5 text-center">
              Quick Demo Fill
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {DEMO_ACCOUNTS.map((acc) => {
                const isSelected =
                  email === acc.email && password === acc.password;
                return (
                  <button
                    key={acc.label}
                    type="button"
                    onClick={() => {
                      setEmail(acc.email);
                      setPassword(acc.password);
                      toast.info(`${acc.label} credentials filled!`);
                    }}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-colors duration-200 ${
                      isSelected
                        ? "bg-espresso text-white border-espresso shadow-sm"
                        : "bg-white text-espresso border-[#e5ddd0] hover:border-yellow hover:bg-[#fef7e6]"
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg inline-flex items-center justify-center text-sm shrink-0 ${
                        isSelected
                          ? "bg-yellow/20 text-yellow"
                          : "bg-cream text-amber"
                      }`}
                    >
                      {acc.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold leading-tight">
                        {acc.label}
                      </span>
                      <span
                        className={`block text-[10px] truncate mt-0.5 ${
                          isSelected ? "text-white/70" : "text-gray"
                        }`}
                      >
                        Tap to fill
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
