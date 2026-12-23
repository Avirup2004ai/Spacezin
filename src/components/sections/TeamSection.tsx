import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_TEAM } from "@/data/studio";
import { Reveal } from "@/components/ui/Reveal";

export function TeamSection() {
  return (
    <section
      id="team"
      className="py-24 md:py-32 bg-surface text-charcoal border-t border-charcoal/10"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-charcoal/15 mb-16">
            <div className="space-y-4">
              <span className="eyebrow text-olive">08 — The Studio Team</span>
              <h2 className="display-serif text-4xl sm:text-5xl lg:text-6xl">
                Leadership &amp; practice.
              </h2>
            </div>
            <p className="text-sm text-ink-muted max-w-sm">
              A dedicated studio team uniting creative direction, interior design, and
              on-site project coordination.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {STUDIO_TEAM.map((member, idx) => (
            <Reveal key={member.slug} delay={idx * 0.08}>
              <Link
                href={`/team/${member.slug}`}
                className="group block space-y-6"
              >
                {/* Photo Frame (Renders real portrait when supplied, or refined architectural plate) */}
                <div className="arch-image-wrap relative aspect-[4/5] w-full bg-ivory border border-charcoal/15 flex flex-col justify-between p-7 transition-colors duration-500 group-hover:border-charcoal/35">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={`${member.name} — ${member.role}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="eyebrow text-olive">{member.index}</span>
                        <span className="eyebrow text-ink-muted/70">SPACEZIN</span>
                      </div>
                      <div className="my-auto flex items-center justify-center">
                        <span className="display-serif text-7xl sm:text-8xl text-charcoal/20 group-hover:text-olive/50 transition-colors duration-500 select-none">
                          {member.initials}
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-charcoal/10">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                          {member.studioLocation}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-charcoal/45 group-hover:text-charcoal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>
                    </>
                  )}
                </div>

                {/* Name, Role & Details */}
                <div className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="display-serif text-3xl sm:text-4xl text-charcoal group-hover:text-olive transition-colors">
                      {member.name}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-charcoal/40 group-hover:text-charcoal shrink-0 transition-colors" />
                  </div>
                  <p className="text-xs uppercase tracking-[0.18em] text-olive">
                    {member.role}
                  </p>
                  <p className="text-sm leading-relaxed text-ink-muted pt-1">
                    {member.summary}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
