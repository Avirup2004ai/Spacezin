"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight, Play, X } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);

  const youtubeId = STUDIO_INFO.heroYoutubeId;

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setReelOpen(false);
    };
    if (reelOpen) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [reelOpen]);

  return (
    <>
      <section
        ref={containerRef}
        className="relative min-h-[92vh] lg:h-screen w-full overflow-hidden bg-charcoal text-ivory flex items-end"
      >
        {/* Fallback / Instant Poster Photograph */}
        <div className="absolute inset-0">
          <Image
            src="/projects/sony-office-kolkata/sony-reception-lobby.jpg"
            alt="Sony Office Kolkata reception lobby designed by SPACEZIN"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Full-Bleed Autoplay Muted YouTube Reel */}
        {youtubeId && !reducedMotion && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&disablekb=1`}
              title="SPACEZIN Architectural Showreel"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] min-w-full h-[56.25vw] min-h-full border-0"
            />
          </div>
        )}

        {/* Cinematic gradient scrims for crisp editorial contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/45 to-charcoal/55 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-transparent to-transparent pointer-events-none" />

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
                {youtubeId && (
                  <button
                    type="button"
                    onClick={() => setReelOpen(true)}
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-stone hover:text-ivory transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Watch Reel</span>
                  </button>
                )}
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

      {/* Full-Audio Reel Modal */}
      {reelOpen && youtubeId && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="SPACEZIN Showreel"
          className="fixed inset-0 z-50 bg-charcoal/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setReelOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl aspect-video bg-black border border-ivory/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setReelOpen(false)}
              aria-label="Close reel"
              className="absolute -top-11 right-0 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/80 hover:text-ivory cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
              title="SPACEZIN YouTube Reel"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </>
  );
}
