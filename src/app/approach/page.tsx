import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { APPROACH_STAGES, STUDIO_INFO } from "@/data/studio";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "SPACEZIN's four-stage architectural and interior design methodology: Discovery, Concept Design, Design Development, and Final Styling.",
};

export default function ApproachPage() {
  return (
    <div className="pt-28 md:pt-36 bg-ivory text-charcoal">
      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Reveal>
            <span className="eyebrow text-olive">Methodology</span>
            <h1 className="display-serif text-5xl sm:text-6xl lg:text-[5rem] mt-4 max-w-4xl">
              A disciplined four-stage path from brief to handover.
            </h1>
            <p className="text-base md:text-lg text-ink-muted max-w-2xl mt-6 leading-relaxed">
              Every SPACEZIN commission follows a transparent, milestone-driven
              process—aligning spatial ambition, technical detailing, and budget
              discipline.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface border-y border-charcoal/10">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 divide-y divide-charcoal/15">
          {APPROACH_STAGES.map((stage, idx) => (
            <Reveal key={stage.number} delay={idx * 0.05}>
              <div className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-2">
                  <span className="display-serif text-4xl sm:text-5xl text-olive">
                    {stage.number}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h2 className="display-serif text-3xl sm:text-4xl text-charcoal">
                    {stage.title}
                  </h2>
                </div>
                <div className="lg:col-span-6 space-y-3">
                  <p className="text-base md:text-lg font-medium text-charcoal">
                    {stage.summary}
                  </p>
                  <p className="text-sm md:text-base text-ink-muted leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-charcoal/15 mb-14">
              <div className="space-y-3">
                <span className="eyebrow text-olive">Client Collaboration</span>
                <h2 className="display-serif text-4xl sm:text-5xl">
                  Working together at every milestone.
                </h2>
              </div>
              <Link
                href="/contact#enquiry"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-charcoal border-b border-charcoal/35 pb-1 hover:border-charcoal self-start md:self-auto"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {STUDIO_INFO.collaborationPrinciples.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="space-y-3 pt-4 border-t border-charcoal/15">
                  <span className="eyebrow text-olive">0{i + 1}</span>
                  <h3 className="display-serif text-3xl">{p.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
