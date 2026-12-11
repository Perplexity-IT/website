import { Analytics } from "@vercel/analytics/react";
import { Archivo, Fraunces } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyCTA from "../components/StickyCTA";
import ChatWidget from "../components/ChatWidget";
import { MARK_SRC } from "../lib/images";
import { FACEBOOK_PAGE, LINKEDIN, SITE_URL } from "../lib/site";

// Self-hosted at build time by next/font. No runtime Google Fonts request.
// Fraunces is the display face for headlines; Archivo is the body face.
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Perplexity IT | Websites, SEO, Ads, AI & IT Services, Salt Lake City",
    template: "%s | Perplexity IT",
  },
  description:
    "Perplexity IT builds fast websites, runs SEO and Meta + Google ad campaigns, migrates email to Microsoft 365, sets up managed DMARC email authentication, and sets up AI chatbots and AI phone receptionists for businesses and individuals worldwide. On-site IT services in Salt Lake County, Utah.",
  keywords: [
    "web development Salt Lake City",
    "SEO Salt Lake County",
    "Meta ads Utah",
    "Google ads Salt Lake City",
    "IT services Salt Lake County",
    "managed IT Utah",
    "email migration Microsoft 365",
    "email migration services",
    "managed DMARC Salt Lake City",
    "DMARC setup",
    "AI chatbot for small business",
    "AI phone receptionist Salt Lake City",
  ],
  openGraph: {
    title: "Perplexity IT | Websites, SEO, Ads, AI & IT Services",
    description:
      "Web development, SEO, Meta ads, Google ads, email migration, managed DMARC, AI chatbot and AI phone receptionist setup for businesses and individuals worldwide, and on-site IT services in Salt Lake County, from Nabin Pokhrel, Salt Lake City.",
    url: SITE_URL,
    siteName: "Perplexity IT",
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: MARK_SRC,
  },
};

const SERVICE_NAMES = [
  "Web Development",
  "SEO",
  "Meta Ads",
  "Google Ads",
  "IT Services",
  "Email Migration",
  "Managed DMARC",
  "AI Chatbot",
  "AI Phone Receptionist",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Perplexity IT",
  description:
    "Web development, SEO, Meta ads, Google ads, email migration, managed DMARC, AI chatbot and AI phone receptionist setup for businesses and individuals worldwide, and on-site IT services in Salt Lake County, Utah.",
  url: SITE_URL,
  email: "nabin@perplexityit.com",
  areaServed: [
    {
      "@type": "AdministrativeArea",
      name: "Salt Lake County, UT",
    },
    "Worldwide",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Salt Lake City",
    addressRegion: "UT",
    addressCountry: "US",
  },
  founder: {
    "@type": "Person",
    name: "Nabin Pokhrel",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Perplexity IT services",
    itemListElement: SERVICE_NAMES.map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};

// Organization entity for AI search / knowledge graph. No `logo` field:
// the logo is embedded as a data URI (the GitHub connector cannot push
// binary files), and a data URI is not a usable logo URL. Add it once a
// real logo file is hosted.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Perplexity IT",
  description:
    "A one-person company in Salt Lake City, UT: web development, SEO, Meta ads, Google ads, email migration, managed DMARC, IT services, AI chatbots, and AI phone receptionists. Serving businesses and individuals worldwide, with on-site IT in Salt Lake County.",
  url: SITE_URL,
  email: "nabin@perplexityit.com",
  founder: {
    "@type": "Person",
    name: "Nabin Pokhrel",
    url: LINKEDIN,
    jobTitle: "Founder, Perplexity IT",
  },
  sameAs: [FACEBOOK_PAGE, LINKEDIN],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${fraunces.variable}`}>
      <body>
        {/* Marks JS as available so scroll-reveal starts hidden only then. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyCTA />
        <ChatWidget />
        <Analytics />
      </body>
    </html>
  );
}
