import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITIES } from "@/data/studio";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "Comprehensive architecture, interior design, civil construction, electrical engineering, plumbing, air conditioning, LAN networking, and maintenance services.",
};

const CORE_DESIGN_PILLARS = [
  {
    index: "01",
    title: "Space Planning",
    description:
      "Space layouts that balance circulation, furniture, and daily use.",
  },
  {
    index: "02",
    title: "Interior Design",
    description:
      "Coordinated concepts for colors, finishes, lighting, and built-in elements.",
  },
  {
    index: "03",
    title: "Furniture Selection",
    description:
      "Furniture and lighting chosen to suit the space and budget.",
  },
  {
    index: "04",
    title: "Styling & Finishing",
    description:
      "Art, textiles, and accessories that complete the interior.",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-28 md:pt-36 bg-ivory text-charcoal">
      {/* Header */}
      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Reveal>
            <span className="eyebrow text-olive">Services &amp; Capabilities</span>
            <h1 className="display-serif text-5xl sm:text-6xl lg:text-[5rem] mt-4 max-w-4xl">
              End-to-end architectural design and turnkey execution.
            </h1>
            <p className="text-base md:text-lg text-ink-muted max-w-2xl mt-6 leading-relaxed">
              SPACEZIN integrates architectural design, interior craft, civil
              construction, and building engineering services under one accountable
              studio.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Core Design Pillars */}
      <section className="py-16 md:py-24 bg-surface border-y border-charcoal/10">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Reveal>
            <div className="pb-6 border-b border-charcoal/15 mb-12">
              <span className="eyebrow text-olive">Design Foundation</span>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {CORE_DESIGN_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={idx * 0.07}>
                <div className="space-y-3">
                  <span className="eyebrow text-olive">{pillar.index}</span>
                  <h2 className="display-serif text-3xl text-charcoal">
                    {pillar.title}
                  </h2>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Four Disciplines Detailed */}
      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 space-y-24">
          {CAPABILITIES.map((cap, idx) => (
            <Reveal key={cap.id}>
              <article
                id={cap.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center scroll-mt-28 pb-20 border-b border-charcoal/15 last:border-b-0 last:pb-0"
              >
                <div
                  className={`lg:col-span-6 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="arch-image-wrap relative aspect-[16/10] w-full">
                    <Image
                      src={cap.image}
                      alt={cap.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <span className="eyebrow text-olive">Discipline {cap.index}</span>
                  <h2 className="display-serif text-4xl sm:text-5xl text-charcoal">
                    {cap.title}
                  </h2>
                  <p className="text-base text-ink-muted leading-relaxed max-w-xl">
                    {cap.description}
                  </p>
                  <ul className="space-y-3 pt-2 border-t border-charcoal/15">
                    {cap.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm uppercase tracking-[0.14em] text-charcoal"
                      >
                        <span className="w-2 h-[1px] bg-olive" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-charcoal text-ivory">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-3">
            <span className="eyebrow text-stone">Turnkey Partner</span>
            <h2 className="display-serif text-4xl sm:text-5xl">
              Planning a residential or commercial build?
            </h2>
          </div>
          <Link
            href="/contact#enquiry"
            className="inline-flex items-center gap-2.5 bg-ivory text-charcoal px-7 py-4 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-stone transition-colors self-start md:self-auto"
          >
            <span>Discuss Your Scope</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
