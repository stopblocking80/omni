import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Header from "./components/header";
import { siteConfig } from "./lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Engineered Across Critical Sectors`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: siteConfig.keywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Open Graph image`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.legalName,
  url: siteConfig.url,
  description: siteConfig.description,
  foundingDate: siteConfig.foundingDate,
  founder: {
    "@type": "Person",
    name: siteConfig.founder,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.zip,
    addressCountry: siteConfig.address.country,
  },
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Header />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-slate-300/15 bg-slate-950/65">
          <div className="site-shell flex min-h-18 flex-col items-start justify-center gap-3 py-4 text-sm text-slate-300 md:flex-row md:items-center md:justify-between md:py-3">
            <p>
              {siteConfig.name} -{" "}
              <span className="text-slate-100">{siteConfig.tagline}</span>
            </p>
            <div className="flex flex-wrap gap-3 text-slate-200">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/sectors">Sectors</Link>
              <Link href="/products">Products</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/insights">Insights</Link>
            </div>
          </div>
          <div className="site-shell border-t border-slate-300/10 py-2.5">
            <p className="text-xs text-slate-400/70">
              {siteConfig.legalName} · {siteConfig.address.full} · Wyoming LLC
              #{siteConfig.fileNumber} · Est. 2025
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
