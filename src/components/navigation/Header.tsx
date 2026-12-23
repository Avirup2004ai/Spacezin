"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Approach" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const overDarkHero = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          overDarkHero
            ? "bg-transparent text-ivory py-5 lg:py-7"
            : "bg-ivory/95 backdrop-blur-md text-charcoal border-b border-charcoal/10 py-4"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 flex items-center justify-between">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="relative z-10 flex items-center gap-3 group"
            aria-label="SPACEZIN Home"
          >
            <Image
              src="/assets/logo/spacezin-wordmark.png"
              alt="SPACEZIN"
              width={150}
              height={50}
              priority
              className={`h-6 md:h-7 w-auto object-contain transition-all duration-500 ${
                overDarkHero ? "brightness-0 invert" : ""
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 lg:gap-11"
          >
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[12px] tracking-[0.18em] uppercase font-medium transition-opacity duration-300 ${
                    active
                      ? "opacity-100"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className={`absolute -bottom-1.5 left-0 right-0 h-[1px] ${
                        overDarkHero ? "bg-ivory" : "bg-charcoal"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
            <Link
              href="/contact#enquiry"
              className={`inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase font-medium px-4 py-2 border transition-all duration-300 ${
                overDarkHero
                  ? "border-ivory/40 text-ivory hover:bg-ivory hover:text-charcoal"
                  : "border-charcoal/30 text-charcoal hover:bg-charcoal hover:text-ivory"
              }`}
            >
              <span>Enquire</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="md:hidden relative z-10 p-2 -mr-2"
          >
            {mobileOpen ? (
              <X className="w-6 h-6 text-ivory" />
            ) : (
              <Menu
                className={`w-6 h-6 ${overDarkHero ? "text-ivory" : "text-charcoal"}`}
              />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-charcoal text-ivory transition-all duration-500 md:hidden flex flex-col justify-between px-6 pt-28 pb-10 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-6">
          <span className="eyebrow text-stone/70">Navigation</span>
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            <Link
              href="/"
              className="display-serif text-4xl text-ivory hover:text-stone transition-colors"
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="display-serif text-4xl text-ivory hover:text-stone transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-ivory/15 pt-6 space-y-2 text-xs text-stone">
          <p className="uppercase tracking-[0.2em] text-ivory/60">Begampur, Hooghly</p>
          <p>spacezin2016@gmail.com</p>
          <p>+91 84819 56055 / +91 99339 95802</p>
        </div>
      </div>
    </>
  );
}
