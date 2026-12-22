import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  PROJECTS,
  getProjectBySlug,
  getRelatedProjects,
} from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | SPACEZIN`,
      description: project.summary,
      images: [{ url: project.coverImage, alt: project.coverAlt }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const related = getRelatedProjects(slug, 3);

  return (
    <article className="pt-28 md:pt-36 bg-ivory text-charcoal">
      {/* Breadcrumb & Header */}
      <header className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 pb-12">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-ink-muted mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 hover:text-charcoal transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Projects</span>
          </Link>
          <span>/</span>
          <span className="text-charcoal">{project.shortTitle}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <span className="eyebrow text-olive">{project.category}</span>
            <h1 className="display-serif text-5xl sm:text-6xl lg:text-[5rem] text-charcoal">
              {project.title}
            </h1>
          </div>
          <div className="lg:col-span-4 lg:text-right space-y-1 text-sm text-ink-muted">
            <p className="text-charcoal font-medium">{project.location}</p>
            {project.year && <p>Completed {project.year}</p>}
          </div>
        </div>
      </header>

      {/* Large Cover Image */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 pb-16 md:pb-24">
        <div className="arch-image-wrap relative aspect-[16/9] w-full">
          <Image
            src={project.coverImage}
            alt={project.coverAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Case Study Narrative + Specifications */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 pb-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12 border-t border-charcoal/15">
          {/* Introduction & Design Concept */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <div className="space-y-3">
                <span className="eyebrow text-olive">Project Introduction</span>
                <p className="font-editorial text-2xl sm:text-3xl leading-snug text-charcoal">
                  {project.summary}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="space-y-3">
                <span className="eyebrow text-olive">Design Concept</span>
                <p className="text-base md:text-[17px] leading-relaxed text-ink-muted">
                  {project.concept}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Features, Materials, Execution Scope */}
          <div className="lg:col-span-5 space-y-8 bg-surface p-8 sm:p-10 border border-charcoal/10">
            <div className="space-y-3">
              <h2 className="eyebrow text-olive">Design Features</h2>
              <ul className="space-y-2 text-sm text-charcoal/90">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="text-olive mt-0.5">&mdash;</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.materials && project.materials.length > 0 && (
              <div className="space-y-3 pt-6 border-t border-charcoal/15">
                <h2 className="eyebrow text-olive">Materials &amp; Finishes</h2>
                <ul className="space-y-2 text-sm text-ink-muted">
                  {project.materials.map((mat) => (
                    <li key={mat} className="flex items-start gap-2.5">
                      <span className="text-olive mt-0.5">&mdash;</span>
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-3 pt-6 border-t border-charcoal/15">
              <h2 className="eyebrow text-olive">Execution Scope</h2>
              <div className="flex flex-wrap gap-2">
                {project.scope.map((item) => (
                  <span
                    key={item}
                    className="text-[11px] uppercase tracking-[0.14em] px-3 py-1.5 border border-charcoal/20 text-charcoal"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Gallery (Layout varies by project) */}
      <section className="py-16 md:py-24 bg-surface border-y border-charcoal/10">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 space-y-12">
          <div className="pb-4 border-b border-charcoal/15 flex items-center justify-between">
            <span className="eyebrow text-olive">Project Gallery</span>
            <span className="eyebrow text-ink-muted">
              {project.gallery.length} Photographs
            </span>
          </div>

          {project.layoutVariant === "wide-gallery" ? (
            <div className="space-y-12">
              {project.gallery.map((img, i) => (
                <Reveal key={img.src} delay={i * 0.06}>
                  <figure className="space-y-3">
                    <div className="arch-image-wrap relative aspect-[16/9] w-full">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="100vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="text-xs text-ink-muted">
                      {img.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
              {project.gallery.map((img, i) => {
                const span =
                  project.layoutVariant === "asymmetric" && i === 0
                    ? "md:col-span-12 aspect-[16/9]"
                    : "md:col-span-6 aspect-[4/3]";
                return (
                  <Reveal
                    key={img.src}
                    delay={i * 0.08}
                    className={
                      project.layoutVariant === "asymmetric" && i === 0
                        ? "md:col-span-12"
                        : "md:col-span-6"
                    }
                  >
                    <figure className="space-y-3">
                      <div className={`arch-image-wrap relative w-full ${span}`}>
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="text-xs text-ink-muted">
                        {img.caption}
                      </figcaption>
                    </figure>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 space-y-12">
          <div className="flex items-end justify-between pb-6 border-b border-charcoal/15">
            <div>
              <span className="eyebrow text-olive">Continue Exploring</span>
              <h2 className="display-serif text-3xl sm:text-4xl mt-2">
                Related Projects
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
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group block space-y-3"
              >
                <div className="arch-image-wrap relative aspect-[4/3] w-full">
                  <Image
                    src={item.coverImage}
                    alt={item.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <span className="eyebrow text-olive block pt-1">
                  {item.category}
                </span>
                <h3 className="display-serif text-2xl text-charcoal group-hover:text-olive transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-ink-muted">{item.location}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project Strip */}
      <section className="bg-charcoal text-ivory py-16 border-t border-ivory/10">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="eyebrow text-stone">Next Case Study</span>
            <h2 className="display-serif text-3xl sm:text-5xl mt-2">
              {nextProject.title}
            </h2>
          </div>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-3 bg-ivory text-charcoal px-7 py-4 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-stone transition-colors self-start sm:self-auto"
          >
            <span>View Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </article>
  );
}
