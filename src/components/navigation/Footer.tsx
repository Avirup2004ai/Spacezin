import React from "react";
import Link from "next/link";
import Image from "next/image";
import { STUDIO_INFO } from "@/data/studio";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory pt-20 pb-12 border-t border-ivory/10">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Top editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-ivory/15">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="inline-block" aria-label="SPACEZIN">
              <Image
                src="/assets/logo/spacezin-wordmark.png"
                alt="SPACEZIN"
                width={170}
                height={56}
                className="h-7 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-sm leading-relaxed text-ivory/75 max-w-sm">
              Established in 2015, SPACEZIN is an architecture, interior design, and
              turnkey execution studio delivering considered residential, corporate,
              hospitality, and retail environments across India.
            </p>
            <p className="eyebrow text-stone">Inspired Interior — Est. 2015</p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="eyebrow text-stone">Studio</h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link href="/" className="hover:text-ivory transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ivory transition-colors">
                  About the Studio
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-ivory transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-ivory transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/approach" className="hover:text-ivory transition-colors">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ivory transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Disciplines */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="eyebrow text-stone">Disciplines</h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link href="/services#architecture-design" className="hover:text-ivory transition-colors">
                  Architecture &amp; Design
                </Link>
              </li>
              <li>
                <Link href="/services#construction-engineering" className="hover:text-ivory transition-colors">
                  Construction &amp; Engineering
                </Link>
              </li>
              <li>
                <Link href="/services#building-services" className="hover:text-ivory transition-colors">
                  Building Services
                </Link>
              </li>
              <li>
                <Link href="/services#maintenance" className="hover:text-ivory transition-colors">
                  Repairs &amp; Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="eyebrow text-stone">Contact</h3>
            <div className="space-y-3 text-sm text-ivory/80">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-stone/80 mb-1">
                  Head Office
                </p>
                <p className="leading-relaxed">
                  {STUDIO_INFO.contact.headOffice}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-stone/80 mb-1">
                  Branch Office
                </p>
                <p className="leading-relaxed">
                  {STUDIO_INFO.contact.branchOffice}
                </p>
              </div>
              <div className="pt-1 space-y-1">
                {STUDIO_INFO.contact.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="block hover:text-ivory transition-colors"
                  >
                    {phone}
                  </a>
                ))}
                <a
                  href={`mailto:${STUDIO_INFO.contact.email}`}
                  className="inline-flex items-center gap-1 pt-1 text-stone hover:text-ivory transition-colors"
                >
                  <span>{STUDIO_INFO.contact.email}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/55">
          <p>&copy; {new Date().getFullYear()} SPACEZIN. All rights reserved.</p>
          <p className="tracking-[0.12em] uppercase">
            Architecture &middot; Interior Design &middot; Turnkey Execution
          </p>
        </div>
      </div>
    </footer>
  );
}
