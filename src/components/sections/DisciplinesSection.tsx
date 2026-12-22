"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DESIGN_DISCIPLINES } from "@/data/studio";
import { Reveal } from "@/components/ui/Reveal";

export function DisciplinesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = DESIGN_DISCIPLINES[activeIndex];

  return (
    <section className="py-24 md:py-36 bg-ivory text-charcoal border-t border-charcoal/10">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-charcoal/15 mb-14 md:mb-20">
            <div className="space-y-4">
              <span className="eyebrow text-olive">03 — Design Disciplines</span>
              <h2 className="display-serif text-4xl sm:text-5xl lg:text-6xl">
                Five environments, one standard of craft.
              </h2>
            </div>
            <p className="text-sm text-ink-muted max-w-sm">
              Select a discipline to preview our spatial approach across residential,
              corporate, commercial, hospitality, and retail architecture.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Interactive Discipline List */}
          <div className="lg:col-span-6 divide-y divide-charcoal/15 border-y border-charcoal/15">
            {DESIGN_DISCIPLINES.map((discipline, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={discipline.index}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left py-6 md:py-7 transition-colors duration-300 cursor-pointer flex items-start justify-between gap-6 ${
                    isActive ? "text-charcoal" : "text-charcoal/55 hover:text-charcoal"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-4">
                      <span className="eyebrow text-olive">{discipline.index}</span>
                      <h3 className="display-serif text-3xl sm:text-4xl">
                        {discipline.title}
                      </h3>
                    </div>
                    <p
                      className={`text-sm leading-relaxed pl-9 max-w-md transition-opacity duration-300 ${
                        isActive ? "opacity-100 text-ink-muted" : "opacity-75"
                      }`}
                    >
                      {discipline.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    className={`w-5 h-5 shrink-0 mt-2 transition-transform duration-300 ${
                      isActive ? "translate-x-0.5 -translate-y-0.5 text-charcoal" : "opacity-30"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Editorial Large Image Frame */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="space-y-5">
              <div className="arch-image-wrap relative aspect-[4/3] w-full bg-concrete">
                {DESIGN_DISCIPLINES.map((item, idx) => (
                  <Image
                    key={item.index}
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover transition-opacity duration-700 ${
                      idx === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between gap-4 pt-1 border-t border-charcoal/15">
                <div>
                  <p className="eyebrow text-olive">{current.subtitle}</p>
                  <p className="text-sm text-ink-muted mt-1">{current.title}</p>
                </div>
                <Link
                  href={`/projects?category=${encodeURIComponent(current.slug)}`}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-charcoal hover:text-olive transition-colors shrink-0"
                >
                  <span>View Works</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
