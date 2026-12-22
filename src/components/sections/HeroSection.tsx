"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.07, opacity: 0.85 },
          { scale: 1, opacity: 1, duration: 1.8, ease: "power3.out" }
        );
      }

      if (textRef.current) {
        const items = textRef.current.querySelectorAll("[data-hero-stagger]");
        gsap.fromTo(
          items,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            stagger: 0.14,
            delay: 0.25,
            ease: "power3.out",
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] lg:h-screen w-full overflow-hidden bg-charcoal text-ivory flex items-end"
    >
      {/* Background Architectural Photograph */}
      <div ref={imageRef} className="absolute inset-0 will-change-transform">
        <Image
          src="/projects/sony-office-kolkata/sony-reception-lobby.jpg"
          alt="Sony Office Kolkata reception lobby designed by SPACEZIN"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Cinematic gradient scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/35 to-charcoal/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/65 via-transparent to-transparent" />
      </div>

      {/* Editorial Foreground */}
      <div
        ref={textRef}
        className="relative z-10 w-full mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 pb-14 md:pb-20 pt-32"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-6">
            <p data-hero-stagger className="eyebrow text-stone">
              Architecture &middot; Interior Design &middot; Est. 2015
            </p>
            <h1
              data-hero-stagger
              className="display-serif text-5xl sm:text-7xl lg:text-[5.75rem] xl:text-[6.5rem] text-ivory"
            >
              Beyond spaces.
              <br />
              <span className="italic font-editorial text-stone/95">
                Into experiences.
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-7 lg:pb-2">
            <p
              data-hero-stagger
              className="text-sm md:text-base leading-relaxed text-ivory/85 max-w-md"
            >
              Thoughtfully designed environments. Distinctive architecture. Spaces
              created around the way people live, work and experience.
            </p>
            <div data-hero-stagger className="flex flex-wrap items-center gap-6">
              <Link
                href="/contact#enquiry"
                className="inline-flex items-center gap-2.5 bg-ivory text-charcoal px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-stone transition-colors duration-300"
              >
                <span>Project Enquiry</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ivory/85 hover:text-ivory border-b border-ivory/30 pb-1 transition-colors"
              >
                <span>Selected Works</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="hidden md:flex items-center justify-between pt-12 mt-10 border-t border-ivory/15 text-[11px] uppercase tracking-[0.22em] text-ivory/60">
          <span>Begampur, Hooghly &middot; West Bengal</span>
          <span className="flex items-center gap-3">
            <span className="w-8 h-[1px] bg-ivory/40" />
            <span>Scroll to Explore</span>
          </span>
        </div>
      </div>
    </section>
  );
}
