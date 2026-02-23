"use client";

import React, { FormEvent, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { IoIosArrowRoundForward } from "react-icons/io";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { services, quickLinks, about, helps } from "./footerData";
import api from "../../lib/api";
import BrandLogo from "../BrandLogo";

interface SocialIcon {
  id: number;
  icon: React.JSX.Element;
  title: string;
  link: string;
}

const socialIcons: SocialIcon[] = [
  { id: 1, icon: <FaFacebookF />, title: "Facebook", link: "https://www.facebook.com" },
  { id: 2, icon: <FaInstagram />, title: "Instagram", link: "https://www.instagram.com" },
  { id: 3, icon: <FaTwitter />, title: "Twitter", link: "https://twitter.com" },
  { id: 4, icon: <FaYoutube />, title: "Youtube", link: "https://youtube.com" },
];

const quickLinkRoutes: Record<string, string> = {
  Menu: "/menu",
  Reviews: "/",
  Blogs: "/blogs",
  "Reserve Table": "/reserve",
  "Order Foods": "/menu",
};

const Footer = (): React.JSX.Element => {
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [subscribing, setSubscribing] = useState<boolean>(false);

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email) {
      toast.error("Please enter your email address.");
      return;
    }

    setSubscribing(true);
    try {
      const response = await api.post<{ message?: string }>("/api/newsletter", {
        email,
      });
      toast.success(
        response.data.message || "Subscribed to HungryHulk newsletter!"
      );
      setNewsletterEmail("");
    } catch (error) {
      console.error("Error subscribing to newsletter:", error);
      toast.error("Unable to subscribe right now. Please try again.");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer className="bg-espresso text-white/80 mt-20">
      <div className="max-w-7xl mx-auto py-14 sm:py-16 px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 sm:gap-10 pb-12 border-b border-white/10">
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link href="/" className="inline-block mb-5" aria-label="HungryHulk Home">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm text-white/60 leading-relaxed max-w-sm mb-6">
              Crafted dishes made from seasonal ingredients, delivered hot to your doorstep or served warm at our table.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="flex items-center gap-2 w-full max-w-sm bg-white/10 rounded-full p-1.5 border border-white/15 focus-within:border-yellow transition-colors"
            >
              <input
                className="min-w-0 w-full flex-1 bg-transparent px-3.5 py-1.5 text-sm text-white placeholder:text-white/45 focus:outline-none"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Join our newsletter..."
              />
              <button
                type="submit"
                disabled={subscribing}
                aria-label="Subscribe"
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center bg-gradient-to-b from-[#c2590a] to-[#9a3412] text-white rounded-full text-xl hover:from-[#d97706] hover:to-[#b45309] disabled:opacity-60 transition-colors"
              >
                <IoIosArrowRoundForward />
              </button>
            </form>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {socialIcons.map((icon) => (
                <a
                  key={icon.id}
                  href={icon.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={icon.title}
                  className="w-9 h-9 shrink-0 aspect-square inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#b45309] hover:text-white transition-colors duration-200"
                >
                  {icon.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display text-lg font-bold text-white mb-4">Services</p>
            <div className="flex flex-col gap-2.5 text-sm">
              {services.map((service, idx) => (
                <Link className="text-white/60 hover:text-yellow transition" key={idx} href="/menu">
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display text-lg font-bold text-white mb-4">Quick Links</p>
            <div className="flex flex-col gap-2.5 text-sm">
              {quickLinks.map((link, idx) => (
                <Link
                  className="text-white/60 hover:text-yellow transition"
                  key={idx}
                  href={quickLinkRoutes[link.title] || "/"}
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display text-lg font-bold text-white mb-4">About</p>
            <div className="flex flex-col gap-2.5 text-sm">
              {about.map((item, idx) => (
                <Link className="text-white/60 hover:text-yellow transition" key={idx} href="/about">
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display text-lg font-bold text-white mb-4">Support</p>
            <div className="flex flex-col gap-2.5 text-sm">
              {helps.map((help, idx) => (
                <Link className="text-white/60 hover:text-yellow transition" key={idx} href="/contact">
                  {help.title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <p>&copy; {new Date().getFullYear()} HungryHulk Kitchen. All rights reserved.</p>
          <p>Crafted with fresh ingredients daily.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
