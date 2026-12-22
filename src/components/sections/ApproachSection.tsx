"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { APPROACH_STAGES } from "@/data/studio";
import { Reveal } from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger);

export function ApproachSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !lineRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-36 bg-surface text-charcoal border-t border-charcoal/10"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-charcoal/15 mb-16 md:mb-24">
            <div className="space-y-4">
              <span className="eyebrow text-olive">06 — Our Approach</span>
              <h2 className="display-serif text-4xl sm:text-5xl lg:text-6xl">
                From brief to final styling.
              </h2>
            </div>
            <Link
              href="/approach"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-charcoal border-b border-charcoal/35 pb-1.5 hover:border-charcoal transition-colors self-start md:self-auto"
            >
              <span>Our Process</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>

        {/* Scroll-Responsive Thin Progress Line */}
        <div className="relative mb-12 hidden md:block">
          <div className="h-[1px] w-full bg-charcoal/15" />
          <div
            ref={lineRef}
            className="absolute top-0 left-0 h-[2px] w-full bg-olive origin-left will-change-transform"
          />
        </div>

        {/* 4-Stage Editorial Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {APPROACH_STAGES.map((stage, idx) => (
            <Reveal key={stage.number} delay={idx * 0.08}>
              <div className="space-y-5 pt-2 border-t border-charcoal/15 md:border-t-0">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-olive">{stage.number}</span>
                  <span className="w-2 h-2 rounded-full bg-charcoal/25" />
                </div>
                <h3 className="display-serif text-3xl text-charcoal">
                  {stage.title}
                </h3>
                <p className="text-sm font-medium text-charcoal leading-relaxed">
                  {stage.summary}
                </p>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {stage.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
