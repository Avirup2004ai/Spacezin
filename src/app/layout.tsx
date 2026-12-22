import type { Metadata } from "next";
import { Instrument_Serif, Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/navigation/Footer";
import { STUDIO_INFO } from "@/data/studio";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://spacezin.in"),
  title: {
    default: "SPACEZIN — Architecture, Interior Design & Turnkey Solutions",
    template: "%s | SPACEZIN",
  },
  description:
    "Established in 2015, SPACEZIN is a West Bengal-based architecture, interior design, and turnkey execution studio delivering residential, corporate, hospitality, and retail environments across 5+ states in India.",
  keywords: [
    "SPACEZIN",
    "Architecture Studio West Bengal",
    "Interior Design Kolkata",
    "Turnkey Interior Solutions India",
    "Corporate Office Interior Design",
    "Hospitality Interior Design",
    "Hooghly Architect",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "SPACEZIN",
    title: "SPACEZIN — Inspired Interior & Architectural Studio",
    description:
      "Thoughtfully designed environments. Distinctive architecture. Over 100 completed residential, corporate, hospitality, and retail projects since 2015.",
    images: [
      {
        url: "/projects/sony-office-kolkata/sony-reception-lobby.jpg",
        width: 1874,
        height: 839,
        alt: "Sony Office Kolkata reception lobby designed by SPACEZIN",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: STUDIO_INFO.brand,
    slogan: STUDIO_INFO.tagline,
    description:
      "Architecture, interior design, civil construction, engineering, and turnkey execution studio established in 2015.",
    foundingDate: "2015",
    email: STUDIO_INFO.contact.email,
    telephone: STUDIO_INFO.contact.phones[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Station Road, Begampur (Near Jagannath Mandir)",
      addressLocality: "Hooghly",
      addressRegion: "West Bengal",
      postalCode: "712306",
      addressCountry: "IN",
    },
    areaServed: "India",
    sameAs: [],
  };

  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${cormorant.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
