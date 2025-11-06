import React, { ReactNode } from "react";
import type { Metadata } from "next";
import { Playfair_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Providers from "../components/Providers";
import Layout from "../Layout/Layout";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HungryHulk — Modern Craft Dining & Fresh Delivery",
  description:
    "Discover handcrafted dishes, bold flavors, and fast delivery from the HungryHulk kitchen.",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): React.JSX.Element {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        <style>{`html,body{background-color:#faf7f2;}body{opacity:0;}`}</style>
        <noscript>
          <style>{`body{opacity:1;}`}</style>
        </noscript>
      </head>
      <body className="font-sans bg-cream text-black antialiased selection:bg-yellow/30 selection:text-espresso">
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
      </body>
    </html>
  );
}
