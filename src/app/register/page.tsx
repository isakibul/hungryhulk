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

export default function RegisterPage(): React.JSX.Element {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { user, hydrated } = useSelector((state: RootState) => state.auth);
  const [name, setName] = useState<string>("");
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
    if (!name.trim() || !email.trim() || password.length < 6) {
      toast.error("Please fill all fields (password min. 6 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.post<{
        message?: string;
        data: { token: string; user: AuthUser };
      }>("/api/auth/register", {
        name: name.trim(),
        email: email.trim(),
        password,
      });

      const { token, user: createdUser } = response.data.data;
      dispatch(setCredentials({ token, user: createdUser }));
      toast.success("Account created! Welcome to HungryHulk.");
      router.push("/");
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? (error.response?.data as { message?: string } | undefined)?.message ||
          "Could not create account."
        : "Unable to register right now.";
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
            Create Account
          </h1>
          <p className="text-sm text-gray mt-1">
            Join HungryHulk for faster checkout and live order tracking.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="reg-name"
              className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5"
            >
              Full Name
            </label>
            <input
              id="reg-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>

          <div>
            <label
              htmlFor="reg-email"
              className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5"
            >
              Email Address
            </label>
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>

          <div>
            <label
              htmlFor="reg-password"
              className="block text-xs font-bold uppercase tracking-wider text-gray mb-1.5"
            >
              Password
            </label>
            <input
              id="reg-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full py-3 px-4 rounded-xl border border-black/10 bg-cream/60 text-sm focus:outline-none focus:border-yellow"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 px-6 rounded-full bg-espresso text-white font-semibold text-sm shadow-md hover:bg-amber disabled:opacity-60 transition mt-2"
          >
            {submitting ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 pt-5 border-t border-black/5 text-center text-xs text-gray">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-amber hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}
