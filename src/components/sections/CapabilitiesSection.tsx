import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITIES } from "@/data/studio";
import { Reveal } from "@/components/ui/Reveal";

export function CapabilitiesSection() {
  return (
    <section className="py-24 md:py-36 bg-ivory text-charcoal border-t border-charcoal/10">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-charcoal/15 mb-16 md:mb-20">
            <div className="space-y-4">
              <span className="eyebrow text-olive">05 — Our Capabilities</span>
              <h2 className="display-serif text-4xl sm:text-5xl lg:text-6xl">
                Integrated turnkey execution.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-charcoal border-b border-charcoal/35 pb-1.5 hover:border-charcoal transition-colors self-start md:self-auto"
            >
              <span>All Services</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-16">
          {CAPABILITIES.map((cap, idx) => (
            <Reveal key={cap.id} delay={idx * 0.08}>
              <article className="group space-y-6 pb-10 border-b border-charcoal/15">
                <div className="arch-image-wrap relative aspect-[16/10] w-full">
                  <Image
                    src={cap.image}
                    alt={cap.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-baseline gap-4">
                    <span className="eyebrow text-olive">{cap.index}</span>
                    <h3 className="display-serif text-3xl sm:text-4xl text-charcoal">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-muted max-w-lg">
                    {cap.description}
                  </p>
                  <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs uppercase tracking-[0.14em] text-charcoal/85">
                    {cap.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-olive inline-block" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
