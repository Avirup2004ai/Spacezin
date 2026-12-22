import React from "react";
import Image from "next/image";
import { CLIENT_LOGOS, STUDIO_INFO } from "@/data/studio";
import { Reveal } from "@/components/ui/Reveal";

export function ExperienceSection() {
  return (
    <section className="py-24 md:py-36 bg-ivory text-charcoal border-t border-charcoal/10">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-charcoal/15 mb-16">
            <div className="lg:col-span-6 space-y-4">
              <span className="eyebrow text-olive">07 — Our Experience</span>
              <h2 className="display-serif text-4xl sm:text-5xl lg:text-6xl">
                Trusted by institutions &amp; enterprises.
              </h2>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-end space-y-4">
              <p className="text-base text-ink-muted leading-relaxed max-w-xl">
                Since {STUDIO_INFO.established}, SPACEZIN has delivered more than 100
                projects across 5+ states in India—spanning corporate offices, banking
                branches, hospitality landmarks, automotive showrooms, healthcare
                facilities, and private residences.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Restrained Client Logo Grid (Verified PDF Assets) */}
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-px bg-charcoal/10 border border-charcoal/10">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.name}
                className="bg-ivory p-6 sm:p-8 flex items-center justify-center aspect-[3/2] group"
                title={client.name}
              >
                <div className="relative w-full h-12 flex items-center justify-center">
                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="object-contain grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
