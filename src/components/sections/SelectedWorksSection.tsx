import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { getProjectBySlug } from "@/data/projects";

export function SelectedWorksSection() {
  const sony = getProjectBySlug("sony-office-kolkata")!;
  const danieli = getProjectBySlug("danieli-india-kolkata")!;
  const axis = getProjectBySlug("axis-bank-ashutosh-road")!;
  const hilton = getProjectBySlug("hilton-hotel-digha")!;
  const jaquar = getProjectBySlug("jaquar-showroom-singur")!;
  const haldia = getProjectBySlug("haldia-power-plant-office")!;
  const goldenSun = getProjectBySlug("hotel-golden-sun-digha")!;
  const residential = getProjectBySlug("residential-projects")!;

  return (
    <section className="py-24 md:py-36 bg-surface text-charcoal border-t border-charcoal/10">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-charcoal/15 mb-16 md:mb-24">
            <div className="space-y-4">
              <span className="eyebrow text-olive">02 — Selected Works</span>
              <h2 className="display-serif text-4xl sm:text-5xl lg:text-6xl">
                Spaces shaped by purpose.
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-charcoal border border-charcoal/25 px-6 py-3.5 hover:bg-charcoal hover:text-ivory transition-colors self-start md:self-auto"
            >
              <span>Explore All Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Portfolio Compositions */}
        <div className="space-y-20 md:space-y-28">
          {/* Row 1: 7/5 Asymmetric Split (Sony + Residential) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-7">
              <Link href={`/projects/${sony.slug}`} className="group block space-y-4">
                <div className="arch-image-wrap relative aspect-[16/9] w-full">
                  <Image
                    src={sony.coverImage}
                    alt={sony.coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-1">
                  <div>
                    <h3 className="display-serif text-2xl sm:text-3xl text-charcoal group-hover:text-olive transition-colors">
                      {sony.title}
                    </h3>
                    <p className="text-xs text-ink-muted mt-1">{sony.location}</p>
                  </div>
                  <span className="eyebrow text-ink-muted shrink-0">{sony.category}</span>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5 lg:pt-16">
              <Link href={`/projects/${residential.slug}`} className="group block space-y-4">
                <div className="arch-image-wrap relative aspect-[4/3] w-full">
                  <Image
                    src={residential.coverImage}
                    alt={residential.coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-1">
                  <div>
                    <h3 className="display-serif text-2xl sm:text-3xl text-charcoal group-hover:text-olive transition-colors">
                      {residential.title}
                    </h3>
                    <p className="text-xs text-ink-muted mt-1">{residential.location}</p>
                  </div>
                  <span className="eyebrow text-ink-muted shrink-0">
                    {residential.category}
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>

          {/* Row 2: 5/7 Reversed Split (Hilton + Axis Bank) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <Reveal className="lg:col-span-5">
              <Link href={`/projects/${hilton.slug}`} className="group block space-y-4">
                <div className="arch-image-wrap relative aspect-[4/3] w-full">
                  <Image
                    src={hilton.coverImage}
                    alt={hilton.coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-1">
                  <div>
                    <h3 className="display-serif text-2xl sm:text-3xl text-charcoal group-hover:text-olive transition-colors">
                      {hilton.title}
                    </h3>
                    <p className="text-xs text-ink-muted mt-1">{hilton.location}</p>
                  </div>
                  <span className="eyebrow text-ink-muted shrink-0">
                    {hilton.category}
                  </span>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-7">
              <Link href={`/projects/${axis.slug}`} className="group block space-y-4">
                <div className="arch-image-wrap relative aspect-[16/9] w-full">
                  <Image
                    src={axis.coverImage}
                    alt={axis.coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-1">
                  <div>
                    <h3 className="display-serif text-2xl sm:text-3xl text-charcoal group-hover:text-olive transition-colors">
                      {axis.title}
                    </h3>
                    <p className="text-xs text-ink-muted mt-1">{axis.location}</p>
                  </div>
                  <span className="eyebrow text-ink-muted shrink-0">
                    {axis.category}
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>

          {/* Row 3: Panoramic Feature (Haldia) */}
          <Reveal>
            <Link href={`/projects/${haldia.slug}`} className="group block space-y-4">
              <div className="arch-image-wrap relative aspect-[21/9] w-full">
                <Image
                  src={haldia.coverImage}
                  alt={haldia.coverAlt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-1">
                <div>
                  <h3 className="display-serif text-2xl sm:text-4xl text-charcoal group-hover:text-olive transition-colors">
                    {haldia.title}
                  </h3>
                  <p className="text-xs text-ink-muted mt-1">{haldia.location}</p>
                </div>
                <span className="eyebrow text-ink-muted">{haldia.category}</span>
              </div>
            </Link>
          </Reveal>

          {/* Row 4: 4/4/4 Editorial Trio with Staggered Vertical Offsets (Jaquar, Golden Sun, Danieli) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="md:col-span-4">
              <Link href={`/projects/${jaquar.slug}`} className="group block space-y-4">
                <div className="arch-image-wrap relative aspect-[4/3] w-full">
                  <Image
                    src={jaquar.coverImage}
                    alt={jaquar.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <span className="eyebrow text-olive">{jaquar.category}</span>
                  <h3 className="display-serif text-2xl text-charcoal group-hover:text-olive transition-colors">
                    {jaquar.title}
                  </h3>
                  <p className="text-xs text-ink-muted">{jaquar.location}</p>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={0.1} className="md:col-span-4 md:pt-10">
              <Link href={`/projects/${goldenSun.slug}`} className="group block space-y-4">
                <div className="arch-image-wrap relative aspect-[4/3] w-full">
                  <Image
                    src={goldenSun.coverImage}
                    alt={goldenSun.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <span className="eyebrow text-olive">{goldenSun.category}</span>
                  <h3 className="display-serif text-2xl text-charcoal group-hover:text-olive transition-colors">
                    {goldenSun.title}
                  </h3>
                  <p className="text-xs text-ink-muted">{goldenSun.location}</p>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={0.2} className="md:col-span-4">
              <Link href={`/projects/${danieli.slug}`} className="group block space-y-4">
                <div className="arch-image-wrap relative aspect-[4/3] w-full">
                  <Image
                    src={danieli.gallery[1]?.src || danieli.coverImage}
                    alt={danieli.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <span className="eyebrow text-olive">{danieli.category}</span>
                  <h3 className="display-serif text-2xl text-charcoal group-hover:text-olive transition-colors">
                    {danieli.title}
                  </h3>
                  <p className="text-xs text-ink-muted">{danieli.location}</p>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
