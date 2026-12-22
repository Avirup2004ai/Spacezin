import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectsArchive } from "@/components/projects/ProjectsArchive";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description:
    "Explore SPACEZIN's completed architecture and interior design portfolio across corporate offices, banking, hospitality, retail showrooms, and private residences.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-28 md:pt-36 pb-24 md:pb-36 bg-ivory text-charcoal">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="space-y-4 pb-12">
            <span className="eyebrow text-olive">Portfolio</span>
            <h1 className="display-serif text-5xl sm:text-6xl lg:text-[5rem] max-w-4xl">
              Selected architectural &amp; interior works.
            </h1>
            <p className="text-base md:text-lg text-ink-muted max-w-2xl leading-relaxed">
              A curated archive of completed corporate, commercial, hospitality,
              retail, and residential environments delivered by SPACEZIN.
            </p>
          </div>
        </Reveal>

        <Suspense
          fallback={
            <div className="py-12 text-sm text-ink-muted">
              Loading portfolio...
            </div>
          }
        >
          <ProjectsArchive />
        </Suspense>
      </div>
    </div>
  );
}
