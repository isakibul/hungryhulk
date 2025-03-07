"use client";

import React, { FormEvent, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { IoIosArrowRoundForward } from "react-icons/io";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { services, quickLinks, about, helps } from "./footerData";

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
  "Reserve Table": "/contact",
  "Order Foods": "/menu",
};

const Footer = (): React.JSX.Element => {
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      toast.error("Please enter your email address.");
      return;
    }
    toast.success("Subscribed to HungryHulk newsletter!");
    setNewsletterEmail("");
  };

  return (
    <footer className="bg-stone border-t border-gray/15">
      <div className="max-w-7xl mx-auto py-14 px-6 font-rubik">
        <Link href="/">
          <img src="/assets/images/site-logo.png" alt="HungryHulk logo" className="w-40 mb-4" />
        </Link>

        <hr className="border-gray/20 mb-12" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          <div className="mb-6">
            <p className="font-righteous text-2xl">
              Subscribe Our <br /> Newsletter
            </p>
            <div className="my-4">
              <form onSubmit={handleSubscribe} className="flex items-center">
                <input
                  className="bg-stone border-b border-black py-1.5 pr-2 focus:outline-none focus:border-yellow w-3/4 text-sm"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="ml-3 text-2xl bg-yellow border border-black rounded-full p-1.5 hover:opacity-90 text-amber transition"
                >
                  <IoIosArrowRoundForward />
                </button>
              </form>
              <div className="mt-5 flex gap-3">
                {socialIcons.map((icon) => (
                  <a
                    key={icon.id}
                    href={icon.link}
                    target="_blank"
                    rel="noreferrer"
                    title={icon.title}
                    className="p-2.5 text-lg text-amber border border-black rounded-full hover:bg-yellow hover:border-yellow hover:text-black transition duration-200"
                  >
                    {icon.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-6 xl:ml-8">
            <p className="font-righteous text-xl mb-3">Service</p>
            <div className="flex flex-col gap-2 text-sm">
              {services.map((service, idx) => (
                <Link className="text-gray hover:text-black hover:underline" key={idx} href="/menu">
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="mb-6 xl:ml-8">
            <p className="font-righteous text-xl mb-3">Quick Links</p>
            <div className="flex flex-col gap-2 text-sm">
              {quickLinks.map((link, idx) => (
                <Link
                  className="text-gray hover:text-black hover:underline"
                  key={idx}
                  href={quickLinkRoutes[link.title] || "/"}
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="mb-6 xl:ml-8">
            <p className="font-righteous text-xl mb-3">About</p>
            <div className="flex flex-col gap-2 text-sm">
              {about.map((item, idx) => (
                <Link className="text-gray hover:text-black hover:underline" key={idx} href="/about">
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="mb-6 xl:ml-8">
            <p className="font-righteous text-xl mb-3">Help</p>
            <div className="flex flex-col gap-2 text-sm">
              {helps.map((help, idx) => (
                <Link className="text-gray hover:text-black hover:underline" key={idx} href="/contact">
                  {help.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
