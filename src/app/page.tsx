import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { StudioIntroSection } from "@/components/sections/StudioIntroSection";
import { SelectedWorksSection } from "@/components/sections/SelectedWorksSection";
import { DisciplinesSection } from "@/components/sections/DisciplinesSection";
import { FeaturedProjectSection } from "@/components/sections/FeaturedProjectSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { EnquirySection } from "@/components/sections/EnquirySection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StudioIntroSection />
      <SelectedWorksSection />
      <DisciplinesSection />
      <FeaturedProjectSection />
      <CapabilitiesSection />
      <ApproachSection />
      <ExperienceSection />
      <TeamSection />
      <EnquirySection />
    </>
  );
}
