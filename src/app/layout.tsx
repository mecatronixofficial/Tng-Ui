import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "@/styles/globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ScrollToTop from "@/components/ScrollToTop";
import OpeningSpecialCard from "@/components/OpeningSpecialCard";
import { siteConfig } from "@/data/site";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const ogImage =
  "/banners/a-picturesque-arrangement-of-cotton-fabric-in-a-rainbow-of-colors-with-expansive-copy-space-perfect-for-use-in-textile-industry-catalogs-or-creative-arts-flyers-free-photo.jpg";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.thangaveltextile.com"),

  title: {
    default: "Thangavel Textile | Textile Manufacturer & Wholesaler in Erode, India",
    template: "%s | Thangavel Textile",
  },

  description:
    "Thangavel Textile is a trusted textile manufacturer and wholesaler in Erode, Tamil Nadu, offering quality cotton petticoats, lungis, towels, bed sheets, and dhotis for wholesale buyers.",

 keywords: [
  "Thangavel Textile",
  "Thangavel Textile Erode,India",
  "textile manufacturer in Erode",
  "textile wholesaler in Erode",
  "textile manufacturer and wholesaler in Erode",
  "cotton textile manufacturer in Erode",
  "cotton textile wholesaler in Erode",
  "textile supplier in Erode",
  "cotton wholesale supplier Tamil Nadu",
  "textile wholesale supplier Tamil Nadu",
  "textile manufacturer in Tamil Nadu",
  "wholesale textile supplier India",
  "cotton textile supplier India",
  "Erode textile manufacturer",
  "Erode textile wholesale supplier"
],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Textiles",
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    url: "/",
    images: [{ url: ogImage, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: "/logo/tng logo.jpeg",
    shortcut: "/logo/tng logo.jpeg",
    apple: "/logo/tng logo.jpeg",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  "@id": "https://www.thangaveltextile.com/#organization",
  name: siteConfig.name,
  description: siteConfig.description,
  url: "https://www.thangaveltextile.com",
  logo: "https://www.thangaveltextile.com/logo/tng%20logo.jpeg",
  image: "https://www.thangaveltextile.com/logo/tng%20logo.jpeg",
  telephone: siteConfig.phone,
  email: siteConfig.email,
  foundingDate: siteConfig.established,
  priceRange: "₹₹",
  founder: { "@type": "Person", name: siteConfig.ceo },
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.line2,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.pincode,
    addressCountry: "IN",
  },
  hasMap: siteConfig.locationMapLink,
  areaServed: { "@type": "Country", name: "India" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:00",
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Tamil"],
    },
  ],
  // Only real profile URLs belong here; bare placeholders like
  // "https://facebook.com" are skipped until actual pages are set in site.ts.
  sameAs: [
    siteConfig.socials.facebook,
    siteConfig.socials.instagram,
    siteConfig.socials.youtube,
  ].filter((url) => {
    try {
      return new URL(url).pathname.replace(/\/$/, "") !== "";
    } catch {
      return false;
    }
  }),
};

// Origin of the backend API, when it lives on another domain. The browser
// calls it for the opening card, visitor counter and forms.
const apiOrigin = (() => {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_API_URL || "");
    return url.hostname === "localhost" || url.hostname === "127.0.0.1" ? null : url.origin;
  } catch {
    return null;
  }
})();

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.thangaveltextile.com/#website",
  name: siteConfig.name,
  url: "https://www.thangaveltextile.com",
  publisher: { "@id": "https://www.thangaveltextile.com/#organization" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head>
        {/* Open connections early: every product, banner and hero image is
            served by Cloudinary, so this saves a round trip on first load. */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        {apiOrigin && <link rel="preconnect" href={apiOrigin} crossOrigin="anonymous" />}
      </head>
      <body className="font-sans bg-cream-50 text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <ScrollToTop />
        <OpeningSpecialCard />
      </body>
    </html>
  );
}
