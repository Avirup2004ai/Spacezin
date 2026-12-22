import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { getProjectBySlug } from "@/data/projects";

export function FeaturedProjectSection() {
  const sony = getProjectBySlug("sony-office-kolkata")!;

  return (
    <section className="py-24 md:py-36 bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-ivory/15 mb-14 md:mb-20">
            <div className="space-y-4">
              <span className="eyebrow text-stone">04 — Featured Project Story</span>
              <h2 className="display-serif text-4xl sm:text-5xl lg:text-6xl text-ivory">
                Sony Office Project, Kolkata
              </h2>
            </div>
            <span className="eyebrow text-stone/80">
              {sony.category} &middot; {sony.year}
            </span>
          </div>
        </Reveal>

        {/* Story Lead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">
          <Reveal className="lg:col-span-7">
            <div className="arch-image-wrap relative aspect-[16/9] w-full">
              <Image
                src={sony.gallery[0].src}
                alt={sony.gallery[0].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 space-y-8">
            <p className="font-editorial italic text-2xl sm:text-3xl leading-snug text-stone">
              &ldquo;{sony.summary}&rdquo;
            </p>
            <p className="text-sm md:text-base leading-relaxed text-ivory/75">
              {sony.concept}
            </p>

            {/* Design Details & Execution Scope */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-ivory/15">
              <div className="space-y-3">
                <h3 className="eyebrow text-stone">Design Details</h3>
                <ul className="space-y-2 text-xs leading-relaxed text-ivory/80">
                  {sony.features.slice(0, 5).map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="text-stone mt-0.5">&mdash;</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="eyebrow text-stone">Execution Scope</h3>
                <ul className="space-y-2 text-xs leading-relaxed text-ivory/80">
                  {sony.scope.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <span className="text-stone mt-0.5">&mdash;</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href={`/projects/${sony.slug}`}
                className="inline-flex items-center gap-2.5 bg-ivory text-charcoal px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-stone transition-colors"
              >
                <span>Explore Project Case Study</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Supporting Gallery Pair */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {sony.gallery.slice(1).map((img, i) => (
            <Reveal key={img.src} delay={i * 0.1}>
              <figure className="space-y-3">
                <div className="arch-image-wrap relative aspect-[16/9] w-full">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="text-xs text-ivory/65">{img.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
