import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { STUDIO_INFO } from "@/data/studio";

export function EnquirySection() {
  return (
    <section
      id="enquiry"
      className="py-24 md:py-36 bg-ivory text-charcoal border-t border-charcoal/10"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <span className="eyebrow text-olive">09 — Project Enquiry</span>
              <h2 className="display-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal mt-4">
                Let&rsquo;s create something meaningful.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base md:text-lg leading-relaxed text-ink-muted max-w-md">
                Tell us about your space, your vision and what you want to create.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="pt-8 border-t border-charcoal/15 space-y-5 text-sm">
                <div>
                  <p className="eyebrow text-ink-muted mb-1">Direct Line</p>
                  <p className="text-charcoal font-medium">
                    {STUDIO_INFO.contact.phones.slice(0, 2).join(" / ")}
                  </p>
                </div>
                <div>
                  <p className="eyebrow text-ink-muted mb-1">Email</p>
                  <a
                    href={`mailto:${STUDIO_INFO.contact.email}`}
                    className="text-charcoal font-medium hover:text-olive transition-colors"
                  >
                    {STUDIO_INFO.contact.email}
                  </a>
                </div>
                <div>
                  <p className="eyebrow text-ink-muted mb-1">Studio Location</p>
                  <p className="text-ink-muted leading-relaxed">
                    {STUDIO_INFO.contact.headOffice}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="bg-surface p-8 sm:p-12 border border-charcoal/10">
                <EnquiryForm />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
