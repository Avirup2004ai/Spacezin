import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { STUDIO_TEAM, getTeamMemberBySlug } from "@/data/studio";
import { PROJECTS } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return STUDIO_TEAM.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) return { title: "Team Member Not Found" };

  return {
    title: `${member.name} — ${member.role}`,
    description: member.summary,
  };
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) notFound();

  const currentIdx = STUDIO_TEAM.findIndex((m) => m.slug === slug);
  const nextMember = STUDIO_TEAM[(currentIdx + 1) % STUDIO_TEAM.length];
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <article className="pt-28 md:pt-36 bg-ivory text-charcoal">
      {/* Breadcrumb & Header */}
      <header className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 pb-16">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-ink-muted mb-8">
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 hover:text-charcoal transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>About Us</span>
          </Link>
          <span>/</span>
          <span className="text-charcoal">{member.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Portrait Frame */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative aspect-[4/5] w-full bg-surface border border-charcoal/15 flex flex-col justify-between p-8 sm:p-10">
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="eyebrow text-olive">
                        Studio Member {member.index}
                      </span>
                      <span className="eyebrow text-ink-muted">SPACEZIN</span>
                    </div>
                    <div className="my-auto flex items-center justify-center">
                      <span className="display-serif text-8xl sm:text-9xl text-charcoal/20 select-none">
                        {member.initials}
                      </span>
                    </div>
                    <div className="pt-4 border-t border-charcoal/15 flex items-center justify-between text-xs text-ink-muted">
                      <span>{member.studioLocation}</span>
                      <span className="uppercase tracking-[0.16em]">Est. 2015</span>
                    </div>
                  </>
                )}
              </div>
            </Reveal>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-7 space-y-10 lg:pt-4">
            <Reveal>
              <div className="space-y-4">
                <span className="eyebrow text-olive">{member.role}</span>
                <h1 className="display-serif text-5xl sm:text-6xl lg:text-[4.75rem] text-charcoal">
                  {member.name}
                </h1>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="font-editorial text-2xl sm:text-3xl leading-snug text-charcoal/90 max-w-2xl">
                {member.summary}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="pt-8 border-t border-charcoal/15 space-y-4">
                <h2 className="eyebrow text-olive">Core Responsibilities</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {member.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-3 text-sm text-charcoal py-3 px-4 bg-surface border border-charcoal/10"
                    >
                      <span className="w-1.5 h-1.5 bg-olive shrink-0" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="pt-4 flex flex-wrap items-center gap-6">
                <Link
                  href="/contact#enquiry"
                  className="inline-flex items-center gap-2.5 bg-charcoal text-ivory px-7 py-4 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-olive transition-colors"
                >
                  <span>Discuss a Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-charcoal border-b border-charcoal/35 pb-1 hover:border-charcoal transition-colors"
                >
                  <span>Explore Studio Works</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      {/* Studio Works Strip */}
      <section className="py-20 bg-surface border-t border-charcoal/10">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 space-y-10">
          <div className="flex items-end justify-between pb-6 border-b border-charcoal/15">
            <div>
              <span className="eyebrow text-olive">Studio Portfolio</span>
              <h2 className="display-serif text-3xl sm:text-4xl mt-2">
                Selected SPACEZIN Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-charcoal hover:text-olive transition-colors"
            >
              <span>All Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group block space-y-3"
              >
                <div className="arch-image-wrap relative aspect-[4/3] w-full">
                  <Image
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <span className="eyebrow text-olive block pt-1">
                  {project.category}
                </span>
                <h3 className="display-serif text-2xl text-charcoal group-hover:text-olive transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-ink-muted">{project.location}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Next Team Member Strip */}
      <section className="bg-charcoal text-ivory py-16 border-t border-ivory/10">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="eyebrow text-stone">Next Team Member</span>
            <h2 className="display-serif text-3xl sm:text-5xl mt-2">
              {nextMember.name}
            </h2>
            <p className="text-xs uppercase tracking-[0.18em] text-stone/80 mt-2">
              {nextMember.role}
            </p>
          </div>
          <Link
            href={`/team/${nextMember.slug}`}
            className="inline-flex items-center gap-3 bg-ivory text-charcoal px-7 py-4 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-stone transition-colors self-start sm:self-auto"
          >
            <span>View Profile</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </article>
  );
}
