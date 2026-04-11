import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ricardo Ramirez — Product Manager",
  description:
    "Product Manager with 10+ years building B2C, B2B, and B2B2C SaaS products. I bridge strategy, design, and engineering to ship things people love.",
  openGraph: {
    title: "Ricardo Ramirez — Product Manager",
    description:
      "Product Manager with 10+ years building B2C, B2B, and B2B2C SaaS products.",
    url: "https://ricardoramirez.com",
    siteName: "Ricardo Ramirez",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ricardo Ramirez — Product Manager",
    description:
      "Product Manager with 10+ years building B2C, B2B, and B2B2C SaaS products.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
