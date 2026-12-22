import type { Metadata } from "next";
import { STUDIO_INFO } from "@/data/studio";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with SPACEZIN in Begampur, Hooghly, West Bengal for residential, corporate, commercial, hospitality, and retail architecture and interior design.",
};

export default function ContactPage() {
  return (
    <div className="pt-28 md:pt-36 pb-24 bg-ivory text-charcoal">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal>
          <span className="eyebrow text-olive">Contact</span>
          <h1 className="display-serif text-5xl sm:text-6xl lg:text-[5rem] mt-4 max-w-4xl">
            Let&rsquo;s create something meaningful.
          </h1>
          <p className="text-base md:text-lg text-ink-muted max-w-2xl mt-6 leading-relaxed">
            Tell us about your space, your vision and what you want to create.
          </p>
        </Reveal>

        <div
          id="enquiry"
          className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 mt-16 pt-14 border-t border-charcoal/15"
        >
          {/* Studio Contact Details */}
          <div className="lg:col-span-5 space-y-10">
            <Reveal>
              <div className="space-y-2">
                <p className="eyebrow text-olive">Head Office</p>
                <p className="text-base text-charcoal leading-relaxed">
                  {STUDIO_INFO.contact.headOffice}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="space-y-2">
                <p className="eyebrow text-olive">Branch Office</p>
                <p className="text-base text-charcoal leading-relaxed">
                  {STUDIO_INFO.contact.branchOffice}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-2">
                <p className="eyebrow text-olive">Phone</p>
                <div className="space-y-1">
                  {STUDIO_INFO.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="block text-base text-charcoal hover:text-olive transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="space-y-2">
                <p className="eyebrow text-olive">Email</p>
                <a
                  href={`mailto:${STUDIO_INFO.contact.email}`}
                  className="text-base text-charcoal hover:text-olive transition-colors"
                >
                  {STUDIO_INFO.contact.email}
                </a>
              </div>
            </Reveal>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="bg-surface p-8 sm:p-12 border border-charcoal/10">
                <EnquiryForm />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
