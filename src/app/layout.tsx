import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { GoogleAnalytics } from "@next/third-parties/google";
import { MotionProvider } from "@/components/MotionProvider";
import { PageTransitions } from "@/components/PageTransitions";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ricardobuilds.com"),
  title: "Ricardo Ramirez | Product Builder",
  description:
    "Product Builder and Founder of Sprintt with 10+ years shipping B2C, B2B, and B2B2C SaaS. I bridge strategy, design, and engineering to ship things people love.",
  icons: {
    icon: "/brand/logos/Favicons/browser.png",
    apple: "/brand/logos/Favicons/iPhone.png",
    other: {
      rel: "icon",
      url: "/brand/logos/Favicons/Android.png",
    },
  },
  openGraph: {
    title: "Ricardo Ramirez | Product Builder",
    description:
      "Product Builder and Founder of Sprintt with 10+ years shipping B2C, B2B, and B2B2C SaaS.",
    url: "https://ricardobuilds.com",
    siteName: "Ricardo Ramirez",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ricardo Ramirez | Product Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ricardo Ramirez | Product Builder",
    description:
      "Product Builder and Founder of Sprintt with 10+ years shipping B2C, B2B, and B2B2C SaaS.",
    images: ["/brand/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ricardo Ramirez",
  url: "https://ricardobuilds.com",
  image:
    "https://ricardobuilds.com/brand/headshots/ricardo-ramirez-product-builder.jpg",
  jobTitle: "Product Builder",
  description:
    "Product Builder and Founder of Sprintt with 10+ years shipping B2C, B2B, and B2B2C SaaS products across GovTech, cybersecurity, and DevOps.",
  email: "ricardo@sprintt.ai",
  sameAs: [
    "https://www.linkedin.com/in/rdr7",
    "https://github.com/sprinttai",
    "https://sprintt.ai",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Sprintt",
    url: "https://sprintt.ai",
    description:
      "AI consulting firm specializing in product strategy and operating models.",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Freeport",
    addressRegion: "FL",
    addressCountry: "US",
  },
  areaServed: [
    "Freeport, FL",
    "Panama City, FL",
    "Panama City Beach, FL",
    "Santa Rosa Beach, FL",
    "Destin, FL",
    "Miramar Beach, FL",
    "Sandestin, FL",
    "Niceville, FL",
    "Fort Walton Beach, FL",
    "Crestview, FL",
    "Emerald Coast, FL",
    "Northwest Florida",
  ],
  knowsAbout: [
    "Product Management",
    "Product Operations",
    "AI Strategy",
    "AI Consulting",
    "Voice of the Customer",
    "Product Operating Models",
    "Claude Code",
    "Snowflake",
    "GovTech",
    "SaaS",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans">
        <MotionProvider>{children}</MotionProvider>
        <PageTransitions />
      </body>
      <GoogleAnalytics gaId="G-4YT55G52GD" />
    </html>
  );
}
