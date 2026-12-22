import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { STUDIO_INFO } from "@/data/studio";

export function StudioIntroSection() {
  return (
    <section className="py-24 md:py-36 bg-ivory text-charcoal">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Top Eyebrow & Rule */}
        <Reveal>
          <div className="flex items-center justify-between pb-6 border-b border-charcoal/15 mb-14 md:mb-20">
            <span className="eyebrow text-olive">01 — The Practice</span>
            <span className="eyebrow text-ink-muted">Kolkata &amp; Hooghly</span>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Large Serif Statement + Copy */}
          <div className="lg:col-span-6 space-y-8">
            <Reveal>
              <h2 className="display-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.03]">
                Architecture, interior design and execution under one roof.
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-5 text-base md:text-[17px] leading-relaxed text-ink-muted max-w-xl">
                <p>
                  Good design is not simply about how a space looks. It is about how
                  every element works together to create an environment that feels
                  considered, functional and timeless.
                </p>
                <p>
                  At SPACEZIN, we bring architecture, interior design and execution
                  together to transform ideas into meaningful spaces.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-charcoal border-b border-charcoal/35 pb-1.5 hover:border-charcoal transition-colors"
                >
                  <span>About the Studio</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>

            {/* Typographic Statistics (No Cards) */}
            <Reveal delay={0.2}>
              <div className="pt-10 mt-10 border-t border-charcoal/15 grid grid-cols-3 gap-6">
                {STUDIO_INFO.stats.map((stat) => (
                  <div key={stat.label} className="space-y-1.5">
                    <p className="display-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-charcoal">
                      {stat.value}
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Strong Architectural Photograph */}
          <div className="lg:col-span-6 lg:pt-4">
            <Reveal delay={0.15}>
              <figure className="space-y-3">
                <div className="arch-image-wrap relative aspect-[4/3] w-full">
                  <Image
                    src="/projects/danieli-india-kolkata/danieli-open-plan-office.jpg"
                    alt="Danieli India open-plan engineering office designed by SPACEZIN"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between text-xs text-ink-muted pt-1">
                  <span>Danieli India Project — Kolkata</span>
                  <span className="uppercase tracking-[0.16em]">Corporate Office</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
