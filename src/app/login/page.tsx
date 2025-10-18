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
            className="w-full py-3.5 px-6 rounded-full bg-espresso text-white font-semibold text-sm shadow-md hover:bg-amber disabled:opacity-60 transition mt-2"
          >
            {submitting ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-black/5 text-center text-xs text-gray space-y-2">
          <p>
            New to HungryHulk?{" "}
            <Link
              href="/register"
              className="font-semibold text-amber hover:underline"
            >
              Create an account
            </Link>
          </p>
          <div className="bg-cream rounded-xl p-3 text-[11px] text-left space-y-1">
            <p className="font-bold text-espresso">Demo Accounts:</p>
            <p>
              Admin: <span className="font-mono">admin@hungryhulk.kitchen</span> /{" "}
              <span className="font-mono">Admin@12345</span>
            </p>
            <p>
              Customer: <span className="font-mono">customer@hungryhulk.kitchen</span>{" "}
              / <span className="font-mono">Customer@12345</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
