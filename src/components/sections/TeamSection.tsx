import React from "react";
import { STUDIO_TEAM } from "@/data/studio";
import { Reveal } from "@/components/ui/Reveal";

export function TeamSection() {
  return (
    <section className="py-24 md:py-32 bg-surface text-charcoal border-t border-charcoal/10">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {STUDIO_TEAM.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 0.08}>
              <div className="pt-6 border-t border-charcoal/20 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-olive">{member.index}</span>
                  <span className="w-10 h-10 border border-charcoal/20 flex items-center justify-center font-serif text-lg text-charcoal/70">
                    {member.initials}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="display-serif text-3xl sm:text-4xl text-charcoal">
                    {member.name}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.18em] text-ink-muted">
                    {member.role}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
