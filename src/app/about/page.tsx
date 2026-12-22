import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import { Reveal } from "@/components/ui/Reveal";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { TeamSection } from "@/components/sections/TeamSection";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "Established in 2015, SPACEZIN is a West Bengal-based architecture and interior design studio with 100+ completed projects across 5+ states in India.",
};

export default function AboutPage() {
  return (
    <div className="pt-28 md:pt-36">
      {/* Page Hero */}
      <section className="pb-20 md:pb-28 bg-ivory text-charcoal">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Reveal>
            <span className="eyebrow text-olive">About SPACEZIN</span>
            <h1 className="display-serif text-5xl sm:text-6xl lg:text-[5rem] mt-4 max-w-4xl">
              Architecture, interior design and turnkey execution since 2015.
            </h1>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mt-14 pt-12 border-t border-charcoal/15">
            <Reveal className="lg:col-span-6 space-y-6 text-base md:text-lg leading-relaxed text-ink-muted">
              <p>
                Established in 2015, SPACEZIN is a West Bengal-based interior design
                and architectural solutions studio headquartered in Begampur, Hooghly,
                with a proven track record of completing more than 100 projects across
                5+ states in India.
              </p>
              <p>
                From initial consultation, concept development and space planning to 3D
                visualization, material selection, detailed drawings, project
                management and final execution, SPACEZIN provides end-to-end solutions
                under one roof.
              </p>
              <p>
                We focus on maintaining predefined project timelines, delivering
                superior workmanship and ensuring complete client satisfaction across
                residential, corporate, commercial, hospitality, and retail
                environments.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="arch-image-wrap relative aspect-[16/10] w-full">
                <Image
                  src="/projects/sony-office-kolkata/sony-conference-room.jpg"
                  alt="Sony Office executive conference room designed by SPACEZIN"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Statistics Strip */}
          <Reveal delay={0.15}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-14 mt-14 border-t border-charcoal/15">
              {STUDIO_INFO.stats.map((stat) => (
                <div key={stat.label} className="space-y-2">
                  <p className="display-serif text-4xl sm:text-5xl text-charcoal">
                    {stat.value}
                  </p>
                  <p className="eyebrow text-olive">{stat.label}</p>
                  <p className="text-sm text-ink-muted">{stat.note}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Working Together */}
      <section className="py-20 md:py-28 bg-charcoal text-ivory">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-ivory/15 mb-14">
              <div className="space-y-3">
                <span className="eyebrow text-stone">Studio Ethos</span>
                <h2 className="display-serif text-4xl sm:text-5xl text-ivory">
                  Working together.
                </h2>
              </div>
              <Link
                href="/contact#enquiry"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-stone hover:text-ivory border-b border-stone/40 pb-1 self-start md:self-auto"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {STUDIO_INFO.collaborationPrinciples.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="space-y-3 pt-4 border-t border-ivory/15">
                  <span className="eyebrow text-stone">0{i + 1}</span>
                  <h3 className="display-serif text-3xl text-ivory">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-ivory/75">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ExperienceSection />
      <TeamSection />
    </div>
  );
}
