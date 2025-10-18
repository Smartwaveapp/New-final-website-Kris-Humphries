"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/programs", label: "Programs" },
  { href: "/events", label: "Events" },
  { href: "/impact", label: "Impact" },
  { href: "/about", label: "About" },
];

const CTA_LINKS = [
  {
    href: "/donate",
    label: "Donate",
    className:
      "bg-khf-sunrise text-white shadow-[0_12px_30px_rgba(247,116,129,0.35)]",
  },
  {
    href: "/register",
    label: "Register",
    className: "bg-khf-azure text-khf-midnight",
  },
  {
    href: "/sponsor",
    label: "Sponsor",
    className: "bg-white/90 text-khf-midnight ring-1 ring-inset ring-khf-sky",
  },
];

export function SiteHeader(): JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((value) => !value);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="relative sticky top-0 z-50 backdrop-blur-lg">
      <div className="pointer-events-none absolute inset-0 bg-white/80 shadow-khf-soft" aria-hidden />
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:gap-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-khf-lime text-lg font-semibold text-white shadow-khf-soft">
              KH
            </span>
            <span className="hidden flex-col leading-none text-left font-medium text-khf-midnight sm:flex">
              <span className="text-sm uppercase tracking-[0.3em] text-khf-muted">
                Kris Humphries
              </span>
              <span className="text-xl">Foundation</span>
            </span>
            <Image
              src="/assets/logos/khf-wordmark.svg"
              alt="Kris Humphries Foundation"
              width={156}
              height={40}
              className="block sm:hidden"
              priority
            />
          </Link>
        </div>

        <nav className="hidden items-center gap-8 text-sm font-medium text-khf-muted lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors duration-200 hover:text-khf-midnight"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {CTA_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-5 py-2 text-sm font-semibold shadow-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khf-sunrise ${link.className}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-khf-sky/40 text-khf-midnight transition duration-200 hover:border-khf-sky hover:text-khf-sunrise focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khf-sunrise lg:hidden"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
        >
          {isMenuOpen ? (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="m7 7 10 10M17 7 7 17"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 7h14M5 12h14M5 17h14"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`lg:hidden ${
          isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        } transition-opacity duration-200`}
      >
        <div className="mx-4 rounded-3xl bg-white/95 p-6 shadow-khf-soft">
          <nav className="flex flex-col gap-4 text-base font-medium text-khf-midnight">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full bg-khf-cloud/60 px-4 py-3 transition hover:bg-khf-cloud"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            {CTA_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-5 py-3 text-center text-base font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khf-sunrise ${link.className}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
