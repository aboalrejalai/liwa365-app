import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { NavBar } from "@/components/NavBar";
import { DemoNotice } from "@/components/DemoNotice";
import { Footer } from "@/components/Footer";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: {
    default: "LIWA 365 · Every season. A new opportunity.",
    template: "%s · LIWA 365",
  },
  description:
    "LIWA 365 is an AI-powered platform that gives Al Dhafra's youth locally designed business opportunities for every season and occasion of the year. Hackathon MVP with simulated data.",
};

export const viewport: Viewport = {
  themeColor: "#0f2638",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <NavBar />
        <div className="print:hidden">
          <DemoNotice />
        </div>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
