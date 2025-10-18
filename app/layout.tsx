import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle = "Kris Humphries Foundation | Empower Youth Through Sport";
const siteDescription =
  "The Kris Humphries Foundation powers youth through basketball, mentorship, and access so every young person can play with confidence on and off the court.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.krishumphriesfoundation.org"),
  title: {
    default: siteTitle,
    template: "%s | Kris Humphries Foundation",
  },
  description: siteDescription,
  keywords: [
    "Kris Humphries Foundation",
    "youth sports",
    "basketball camps",
    "student athletes",
    "mentorship",
    "community impact",
    "donate",
    "scholarships",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://www.krishumphriesfoundation.org",
    siteName: "Kris Humphries Foundation",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/social/khf-og.svg",
        width: 1200,
        height: 630,
        alt: "Young athletes celebrating with the Kris Humphries Foundation logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    site: "@KrisHumphries",
    creator: "@KrisHumphries",
    images: ["/assets/social/khf-twitter.svg"],
  },
  icons: {
    icon: "/assets/favicons/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground antialiased`}
      >
        <div className="relative flex min-h-screen flex-col bg-background">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-64 max-w-5xl rounded-full bg-gradient-to-b from-khf-sky/40 via-khf-sunrise/20 to-transparent blur-3xl"
          />
          <SiteHeader />
          <main className="flex-1">
            <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
              {children}
            </div>
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
