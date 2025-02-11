import React, { ReactNode } from "react";
import type { Metadata } from "next";
import { Righteous, Rubik } from "next/font/google";
import "./globals.css";
import Providers from "../components/Providers";
import Layout from "../Layout/Layout";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-rubik",
});

const righteous = Righteous({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-righteous",
});

export const metadata: Metadata = {
  title: "HungryHulk",
  description: "Unleashing the Flavors of Freshness, Served Daily Here",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): React.JSX.Element {
  return (
    <html lang="en" className={`${rubik.variable} ${righteous.variable}`}>
      <body className="font-rubik bg-stone">
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
      </body>
    </html>
  );
}
