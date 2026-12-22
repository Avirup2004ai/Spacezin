"use client";

import React, { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, ProjectCategory } from "@/data/projects";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Corporate Office",
  "Commercial",
  "Hospitality",
  "Retail & Showroom",
  "Residential",
];

export function ProjectsArchive() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category");
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  useEffect(() => {
    if (
      initialCat &&
      CATEGORIES.includes(initialCat as "All" | ProjectCategory)
    ) {
      setSelected(initialCat as "All" | ProjectCategory);
    }
  }, [initialCat]);

  const filtered = useMemo(() => {
    if (selected === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === selected);
  }, [selected]);

  return (
    <div className="space-y-14">
      {/* Editorial Filter Bar */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-6 pb-6 border-b border-charcoal/15">
        {CATEGORIES.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`text-xs uppercase tracking-[0.18em] py-2 px-1 transition-all cursor-pointer border-b ${
                active
                  ? "border-charcoal text-charcoal font-medium"
                  : "border-transparent text-ink-muted hover:text-charcoal"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Editorial Asymmetric Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-16">
        {filtered.map((project, idx) => {
          const isWide = idx % 3 === 0;
          return (
            <article
              key={project.slug}
              className={isWide ? "md:col-span-7" : "md:col-span-5"}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group block space-y-4"
              >
                <div
                  className={`arch-image-wrap relative w-full ${
                    isWide ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fill
                    sizes={
                      isWide
                        ? "(max-width: 768px) 100vw, 58vw"
                        : "(max-width: 768px) 100vw, 42vw"
                    }
                    className="object-cover"
                  />
                </div>
                <div className="flex items-start justify-between gap-4 pt-1">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="eyebrow text-olive">
                        {project.category}
                      </span>
                      <span className="text-[11px] text-ink-muted">
                        &middot; {project.location}
                      </span>
                    </div>
                    <h2 className="display-serif text-2xl sm:text-3xl text-charcoal group-hover:text-olive transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-sm text-ink-muted line-clamp-2 max-w-xl pt-1">
                      {project.summary}
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-charcoal/50 group-hover:text-charcoal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
