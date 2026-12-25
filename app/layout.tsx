import type { Metadata, Viewport } from "next";
import "lenis/dist/lenis.css";
import "./fonts.css";
import "./globals.css";
import { brand, contact, SITE_URL } from "@/content/site";
import SmoothScroll from "@/components/motion/SmoothScroll";
import ScrollProgress from "@/components/motion/ScrollProgress";
import RevealObserver from "@/components/motion/RevealObserver";

const siteTitle = `${brand.name} | ${brand.tagline}`;
const siteDescription = `${brand.fullName}: پوشاک بیمار، لباس جراحی و کادر درمان، منسوجات نوزاد و پک بیمار برای بیمارستان‌ها، درمانگاه‌ها و مراکز درمانی. تولید مستقیم، سفارش عمده.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "پوشاک بیمار",
    "لباس بیمارستان",
    "لباس جراحی",
    "اسکراب پرسنل",
    "پک بیمار",
    "گان بیمار",
    "البسه بیمارستانی و پزشکی",
    "تولیدی لباس بیمارستان همدان",
    "سفارش عمده پوشاک پزشکی",
    "مهرپوش",
    "Mehrpoosh",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: SITE_URL,
    siteName: brand.name,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: brand.ogImage,
        width: 1200,
        height: 630,
        alt: `${brand.fullName} — ${contact.person}، ${contact.role} — ${contact.phoneDisplay}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [brand.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = { themeColor: "#0A3B3A" };

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: brand.fullName,
  alternateName: [brand.name, brand.englishName],
  description: siteDescription,
  url: SITE_URL,
  logo: `${SITE_URL}${brand.logo}`,
  image: `${SITE_URL}${brand.ogImage}`,
  telephone: `+98${contact.phoneTel.replace(/^0/, "")}`,
  founder: {
    "@type": "Person",
    name: contact.person,
    jobTitle: contact.role,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "همدان",
    addressCountry: "IR",
  },
  areaServed: {
    "@type": "City",
    name: "همدان",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint, so reveal effects never hide content when JS is off. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">رفتن به محتوای اصلی</a>
        <ScrollProgress />
        {children}
        <SmoothScroll />
        <RevealObserver />
      </body>
    </html>
  );
}
