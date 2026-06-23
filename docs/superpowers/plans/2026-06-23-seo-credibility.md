# SEO Strengthening & Credibility Refinement — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Strengthen the Omnisphere Enterprises website's SEO foundation and add investor-grade credibility signals to support a ~$30,000 sale to a real operating business.

**Architecture:** Data-layer changes flow outward — `siteConfig` and `sectors.ts` are updated first, then layout and pages consume them, then new pages are added last. Each task is independently deployable and buildable.

**Tech Stack:** Next.js 16.2.0 (App Router), React 19, TypeScript 5, Tailwind CSS v4, Framer Motion 12, Radix UI, Stripe

## Global Constraints

- Legal name is always `Omnisphere Enterprises LLC` (not "Omnisphere Enterprises")
- Registered address: `1910 Thomes Ave, Cheyenne, WY 82001`
- Wyoming file number: `2025-001633427`
- Founding date: `2025-03-13`
- Founder name: `Jagan Mohan Reddy Pagidela`
- No phone number or email to display — address block only
- `"use client"` required on any component using `FadeIn` or `Reveal` (they use framer-motion)
- Page files (`page.tsx`) stay as server components; only content components get `"use client"`
- Verify each task with `npm run build` — this runs TypeScript checking and catches all errors
- Design system classes: `glass-card`, `site-shell`, `section-pad`, `grid-overlay` (defined in `app/globals.css`)
- Mining sector is primary — elevated visually and in copy

---

### Task 1: Update `siteConfig` — data foundation

**Files:**
- Modify: `app/lib/site.ts`

**Interfaces:**
- Produces: `siteConfig.address`, `siteConfig.legalName`, `siteConfig.fileNumber`, `siteConfig.foundingDate`, `siteConfig.founder` — used by Tasks 3, 6, 8

- [ ] **Step 1: Replace the entire contents of `app/lib/site.ts`**

```typescript
export const siteConfig = {
  name: "Omnisphere Enterprises",
  shortName: "Omnisphere",
  legalName: "Omnisphere Enterprises LLC",
  url: "https://omnisphere-enterprises.com",
  description:
    "Omnisphere Enterprises LLC is a Wyoming-incorporated enterprise group with mining operations in India and diversified capabilities across smart agriculture, battery technology, digital infrastructure, drones, information technology, mechanical engineering, and real estate.",
  tagline: "Innovate. Build. Thrive.",
  address: {
    street: "1910 Thomes Ave",
    city: "Cheyenne",
    state: "WY",
    zip: "82001",
    country: "US",
    full: "1910 Thomes Ave, Cheyenne, WY 82001",
  },
  fileNumber: "2025-001633427",
  foundingDate: "2025-03-13",
  founder: "Jagan Mohan Reddy Pagidela",
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/sectors", label: "Sectors" },
    { href: "/products", label: "Products" },
    { href: "/contact", label: "Contact" },
  ],
  keywords: [
    "Omnisphere Enterprises",
    "Omnisphere Enterprises LLC",
    "mining company India",
    "US mining enterprise",
    "mining",
    "smart agriculture",
    "battery technology",
    "digital infrastructure",
    "telecommunications",
    "drones",
    "information technology",
    "mechanical engineering",
    "real estate",
    "industrial holding company",
    "industrial group",
    "Wyoming LLC",
    "Jagan Mohan Reddy Pagidela",
  ],
};
```

- [ ] **Step 2: Verify build passes**

```bash
npm run build
```

Expected: build completes with no TypeScript errors. The manifest and layout already consume `siteConfig` by reference, so description and keywords update automatically.

- [ ] **Step 3: Commit**

```bash
git add app/lib/site.ts
git commit -m "feat: expand siteConfig with legal name, address, founder, and mining-focused keywords"
```

---

### Task 2: Update mining sector copy

**Files:**
- Modify: `app/lib/sectors.ts` (mining entry only — lines 11–31)

**Interfaces:**
- Consumes: nothing (pure data)
- Produces: updated `sectors[0]` (mining) with India-specific copy — consumed by Task 7 (homepage card) and the `/sectors/mining` page metadata

- [ ] **Step 1: Replace only the mining sector object in `app/lib/sectors.ts`**

Find and replace the mining entry (first object in the `sectors` array). Replace:

```typescript
  {
    slug: "mining",
    name: "Mining",
    summary:
      "Strategic extraction programs supported by modern operations, disciplined planning, and long-term resource development.",
    focus: ["Resource development", "Operational resilience", "Supply alignment"],
    overview:
      "Omnisphere's mining strategy combines geological intelligence, site logistics, and operational governance to deliver stable production under changing market and regulatory conditions.",
    capabilities: [
      "Remote monitoring for extraction zones and asset performance",
      "Integrated planning for reserves, transport, and processing",
      "Safety-first operational systems with predictive maintenance",
      "Supply-chain continuity planning for high-dependency corridors",
    ],
    outcomes: [
      "Improved site uptime through proactive operational controls",
      "Reduced disruption risk in extraction-to-delivery cycles",
      "Long-horizon reserve planning aligned to enterprise demand",
    ],
  },
```

With:

```typescript
  {
    slug: "mining",
    name: "Mining",
    summary:
      "US-incorporated mining enterprise with active extraction programs in India, combining cross-border resource development, operational governance, and long-term supply strategy.",
    focus: ["India-based extraction", "Operational resilience", "Cross-border governance"],
    overview:
      "Omnisphere's mining division operates cross-border resource extraction programs from a US enterprise base, with active operations in India. Our approach combines geological intelligence, site logistics, and disciplined operational governance to deliver stable production under evolving market and regulatory conditions in one of the world's most resource-rich jurisdictions.",
    capabilities: [
      "Cross-border mining operations under US enterprise governance",
      "Remote monitoring for extraction zones and asset performance in India",
      "Integrated planning for reserves, transport, and processing across international corridors",
      "Safety-first operational systems with predictive maintenance",
      "Regulatory compliance across Indian mining jurisdictions",
      "Supply-chain continuity planning for high-dependency extraction corridors",
    ],
    outcomes: [
      "Improved site uptime through proactive operational controls",
      "Reduced disruption risk in cross-border extraction-to-delivery cycles",
      "Long-horizon reserve planning aligned to enterprise demand",
      "Structured US-India operational governance for investor confidence",
    ],
  },
```

- [ ] **Step 2: Verify build passes**

```bash
npm run build
```

Expected: build completes with no errors.

- [ ] **Step 3: Commit**

```bash
git add app/lib/sectors.ts
git commit -m "feat: update mining sector copy with India-specific language and cross-border governance framing"
```

---

### Task 3: Add JSON-LD schema + update footer in layout

**Files:**
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: `siteConfig.legalName`, `siteConfig.url`, `siteConfig.description`, `siteConfig.foundingDate`, `siteConfig.founder`, `siteConfig.address`, `siteConfig.nav` (now includes About from Task 1)
- Produces: Organization JSON-LD in `<body>`, updated footer with address + LLC number + Insights link

- [ ] **Step 1: Replace `app/layout.tsx` with the following**

```tsx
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
```

- [ ] **Step 2: Verify build passes**

```bash
npm run build
```

Expected: build completes with no errors. The JSON-LD script will be in the rendered HTML of every page.

- [ ] **Step 3: Verify JSON-LD renders correctly**

Start `npm run dev`, open `http://localhost:3000`, view page source, and confirm you see:
```
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization"...
```

- [ ] **Step 4: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: add Organization JSON-LD schema and update footer with registered address and LLC number"
```

---

### Task 4: Expand sitemap

**Files:**
- Modify: `app/sitemap.ts`

**Interfaces:**
- Consumes: `siteConfig.url`, `sectors` array
- Produces: sitemap entries for `/products`, `/about`, `/insights`

- [ ] **Step 1: Replace `app/sitemap.ts`**

```typescript
import type { MetadataRoute } from "next";
import { siteConfig } from "./lib/site";
import { sectors } from "./lib/sectors";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const sectorRoutes = sectors.map((sector) => ({
    url: `${siteConfig.url}/sectors/${sector.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: sector.slug === "mining" ? 0.9 : 0.85,
  }));

  return [
    {
      url: siteConfig.url,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/sectors`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/products`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/insights`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    },
    ...sectorRoutes,
  ];
}
```

- [ ] **Step 2: Verify build passes**

```bash
npm run build
```

- [ ] **Step 3: Commit**

```bash
git add app/sitemap.ts
git commit -m "feat: add /products, /about, /insights to sitemap; elevate mining sector priority"
```

---

### Task 5: Fix per-page metadata

**Files:**
- Modify: `app/products/page.tsx`
- Modify: `app/sectors/page.tsx`
- Modify: `app/sectors/[slug]/page.tsx`
- Modify: `app/contact/page.tsx`

**Interfaces:**
- Consumes: sector `overview` field (richer than `summary` for meta descriptions)
- Produces: unique `title`, `description`, and `canonical` on every route

- [ ] **Step 1: Update `app/products/page.tsx`**

```tsx
import { Metadata } from "next";
import ProductsContent from "../components/products-content";

export const metadata: Metadata = {
  title: "Products & Services",
  description:
    "Industrial products and services from Omnisphere Enterprises LLC — IoT sensor kits, drone inspection, battery storage modules, network assessments, and enterprise IT consulting.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return <ProductsContent />;
}
```

- [ ] **Step 2: Update `app/sectors/page.tsx`**

```tsx
import { Metadata } from "next";
import SectorsContent from "../components/sectors-content";

export const metadata: Metadata = {
  title: "Industry Sectors",
  description:
    "Omnisphere Enterprises LLC operates across 8 integrated sectors: mining (India), smart agriculture, battery technology, digital infrastructure, drones, IT, mechanical engineering, and real estate.",
  alternates: {
    canonical: "/sectors",
  },
};

export default function SectorsPage() {
  return <SectorsContent />;
}
```

- [ ] **Step 3: Update `app/sectors/[slug]/page.tsx`**

The description now uses `sector.overview` (richer, ~200 chars) instead of `sector.summary`. No structural changes — only the `generateMetadata` return value changes.

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SectorDetailContent from "../../components/sector-detail-content";
import { getSectorBySlug, sectors } from "../../lib/sectors";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return sectors.map((sector) => ({ slug: sector.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSectorBySlug(slug);

  if (!sector) {
    return { title: "Sector Not Found" };
  }

  return {
    title: sector.name,
    description: sector.overview,
    alternates: {
      canonical: `/sectors/${sector.slug}`,
    },
  };
}

export default async function SectorDetailPage({ params }: Props) {
  const { slug } = await params;
  const sector = getSectorBySlug(slug);

  if (!sector) {
    notFound();
  }

  return <SectorDetailContent sector={sector} />;
}
```

- [ ] **Step 4: Update `app/contact/page.tsx`**

```tsx
import { Metadata } from "next";
import { Suspense } from "react";
import ContactContent from "../components/contact-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Omnisphere Enterprises LLC for partnership inquiries, investment discussions, or operational consulting. Registered in Cheyenne, Wyoming.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <Suspense fallback={<ContactLoadingSkeleton />}>
      <ContactContent />
    </Suspense>
  );
}

function ContactLoadingSkeleton() {
  return (
    <main className="section-pad grid-overlay relative overflow-hidden">
      <div className="site-shell relative z-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <div className="h-4 w-24 animate-pulse rounded bg-slate-700" />
          <div className="h-16 w-3/4 animate-pulse rounded bg-slate-700" />
          <div className="h-20 w-full animate-pulse rounded bg-slate-700" />
        </div>
        <div className="glass-card h-[500px] animate-pulse p-6" />
      </div>
    </main>
  );
}
```

- [ ] **Step 5: Verify build passes**

```bash
npm run build
```

- [ ] **Step 6: Commit**

```bash
git add app/products/page.tsx app/sectors/page.tsx "app/sectors/[slug]/page.tsx" app/contact/page.tsx
git commit -m "feat: add unique metadata and canonical tags to all pages"
```

---

### Task 6: Refine contact page content

**Files:**
- Modify: `app/components/contact-content.tsx`

**Interfaces:**
- Consumes: `siteConfig.legalName`, `siteConfig.address.full`, `siteConfig.fileNumber` (from Task 1)

The contact page currently shows three placeholder email addresses. Replace them with the registered address block. The framing paragraph is also updated to reflect the real inquiry intent.

- [ ] **Step 1: Add `siteConfig` import at the top of `app/components/contact-content.tsx`**

After the existing imports, add:
```tsx
import { siteConfig } from "../lib/site";
```

- [ ] **Step 2: Replace the framing paragraph and email block**

Find in `app/components/contact-content.tsx`:
```tsx
          <p className="max-w-2xl text-base leading-8 text-slate-200/90 md:text-lg">
            Reach out to discuss partnerships, investment opportunities, and
            cross-sector initiatives with Omnisphere Enterprises.
          </p>
          <Separator.Root className="my-6 h-px w-full max-w-xl bg-slate-300/20" decorative />
          <div className="space-y-3 text-slate-200">
            <p>General inquiries: hello@omnisphere-enterprises.com</p>
            <p>Partnerships: partnerships@omnisphere-enterprises.com</p>
            <p>Operations: operations@omnisphere-enterprises.com</p>
          </div>
```

Replace with:
```tsx
          <p className="max-w-2xl text-base leading-8 text-slate-200/90 md:text-lg">
            Reach us for partnership inquiries, investment discussions, or
            operational consulting.
          </p>
          <Separator.Root className="my-6 h-px w-full max-w-xl bg-slate-300/20" decorative />
          <div className="space-y-1">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100/80">
              Registered Office
            </p>
            <p className="text-slate-200">{siteConfig.legalName}</p>
            <p className="text-slate-200">{siteConfig.address.full}</p>
            <p className="text-sm text-slate-400/80">
              Wyoming LLC · File #{siteConfig.fileNumber}
            </p>
          </div>
```

- [ ] **Step 3: Verify build passes**

```bash
npm run build
```

- [ ] **Step 4: Visually verify**

Run `npm run dev`, open `http://localhost:3000/contact`. Confirm:
- Address block appears below the separator
- No email addresses visible
- Form still works (submit shows success state)

- [ ] **Step 5: Commit**

```bash
git add app/components/contact-content.tsx
git commit -m "feat: replace placeholder email addresses with registered office address block on contact page"
```

---

### Task 7: Enhance homepage

**Files:**
- Modify: `app/components/landing-content.tsx`

**Changes:**
1. 4th stat in Enterprise Pulse aside
2. Mining card left-border accent
3. Credibility strip between sectors grid and strategy section

- [ ] **Step 1: Add the 4th highlight stat**

Find in `app/components/landing-content.tsx`:
```tsx
const highlights = [
  { value: "08", label: "Core sectors integrated under one enterprise system." },
  { value: "24/7", label: "Industrial and digital operations mindset." },
  { value: "01", label: "Unified strategy with long-horizon discipline." },
];
```

Replace with:
```tsx
const highlights = [
  { value: "08", label: "Core sectors integrated under one enterprise system." },
  { value: "24/7", label: "Industrial and digital operations mindset." },
  { value: "01", label: "Unified strategy with long-horizon discipline." },
  { value: "2025", label: "Year of incorporation, Wyoming LLC." },
];
```

- [ ] **Step 2: Add Mining card left-border accent**

`Reveal` in `app/components/scroll-reveal.tsx` only accepts `children`, `delay`, and `className` — no `style` prop. Use Tailwind's arbitrary value syntax in `className` instead.

Find in `app/components/landing-content.tsx`:
```tsx
            {sectors.slice(0, 4).map((sector, index) => (
              <Reveal
                key={sector.slug}
                delay={0.06 * index}
                className="glass-card p-4"
              >
```

Replace with:
```tsx
            {sectors.slice(0, 4).map((sector, index) => (
              <Reveal
                key={sector.slug}
                delay={0.06 * index}
                className={`glass-card p-4${sector.slug === "mining" ? " [border-left:2px_solid_rgba(34,211,238,0.5)]" : ""}`}
              >
```

- [ ] **Step 3: Add credibility strip between the sectors grid section and the strategy cards section**

Find in `app/components/landing-content.tsx`:
```tsx
      <section className="py-8 md:py-10">
        <div className="site-shell">
          <Separator.Root className="mb-5 h-px w-full bg-slate-300/20" decorative />
          <div className="grid gap-3 lg:grid-cols-3">
```

Insert a new section **before** this section (between the sectors grid section and this strategy section):

```tsx
      <section className="py-0">
        <div className="site-shell">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-y border-slate-300/15 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100/70">
            {(["Wyoming LLC", "Est. March 2025", "8 Integrated Sectors", "Mining-Led Portfolio"] as const).map(
              (item, i, arr) => (
                <span key={item} className="flex items-center gap-5">
                  {item}
                  {i < arr.length - 1 && (
                    <span className="text-slate-600" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              )
            )}
          </div>
        </div>
      </section>

```

- [ ] **Step 4: Verify build passes**

```bash
npm run build
```

- [ ] **Step 5: Visually verify**

Run `npm run dev`, open `http://localhost:3000`. Confirm:
- Enterprise Pulse aside now shows 4 stat cards (08, 24/7, 01, 2025)
- Mining card has a subtle cyan left-border accent
- Credibility strip shows between the sector cards and strategy cards

- [ ] **Step 6: Commit**

```bash
git add app/components/landing-content.tsx
git commit -m "feat: add credibility strip, 4th Enterprise Pulse stat, and Mining card accent to homepage"
```

---

### Task 8: Create About page

**Files:**
- Create: `app/about/page.tsx`
- Create: `app/components/about-content.tsx`

**Interfaces:**
- Consumes: `siteConfig` (legalName, address, fileNumber, foundingDate, founder, shortName), `sectors` (for count)
- Produces: `/about` route with company identity, leadership card, credibility stats

- [ ] **Step 1: Create `app/about/page.tsx`**

```tsx
import type { Metadata } from "next";
import AboutContent from "../components/about-content";
import { siteConfig } from "../lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${siteConfig.legalName} is a Wyoming-incorporated enterprise group led by ${siteConfig.founder}, with mining operations in India and a diversified portfolio across 8 integrated sectors.`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
```

- [ ] **Step 2: Create `app/components/about-content.tsx`**

```tsx
"use client";

import { siteConfig } from "../lib/site";
import { sectors } from "../lib/sectors";
import { FadeIn, Reveal } from "./scroll-reveal";

const companyFacts = [
  { label: "Legal Name", value: siteConfig.legalName },
  { label: "Entity Type", value: "Domestic Limited-Liability Company" },
  { label: "Jurisdiction", value: "Wyoming, United States" },
  { label: "File Number", value: siteConfig.fileNumber },
  { label: "Incorporated", value: "March 13, 2025" },
  { label: "Filing Status", value: "Active" },
  { label: "Registered Address", value: siteConfig.address.full },
  { label: "Primary Operations", value: "Mining — India" },
];

const credibilityStats = [
  { value: "WY", label: "LLC Jurisdiction" },
  { value: "2025", label: "Year Established" },
  { value: String(sectors.length).padStart(2, "0"), label: "Integrated Sectors" },
  { value: "Active", label: "Filing Status" },
];

const founderInitials = siteConfig.founder
  .split(" ")
  .map((w) => w[0])
  .join("")
  .slice(0, 2);

export default function AboutContent() {
  return (
    <main className="section-pad grid-overlay relative overflow-hidden">
      <div className="site-shell relative z-10">
        <FadeIn delay={0.05} className="mb-10 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/90">
            About
          </p>
          <h1 className="text-balance max-w-[16ch] font-mono text-4xl uppercase leading-tight text-white md:text-6xl">
            Built for long-horizon enterprise.
          </h1>
        </FadeIn>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="space-y-6">
            <p className="text-base leading-8 text-slate-200/90 md:text-lg">
              {siteConfig.legalName} is a Wyoming-incorporated enterprise group with
              active mining operations in India and a diversified portfolio spanning{" "}
              {sectors.length} integrated sectors. The company is structured for
              long-horizon growth where infrastructure demand and technology
              convergence meet.
            </p>
            <p className="text-base leading-8 text-slate-200/90">
              Incorporated in Wyoming in March 2025, {siteConfig.shortName} operates
              under US enterprise governance — bringing institutional discipline to
              cross-border industrial programs in emerging markets, beginning with
              resource extraction in India.
            </p>

            <div className="glass-card overflow-hidden">
              {companyFacts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={`flex flex-col gap-0.5 px-5 py-3.5 sm:flex-row sm:items-baseline sm:gap-4 ${
                    i < companyFacts.length - 1 ? "border-b border-slate-300/15" : ""
                  }`}
                >
                  <span className="w-[180px] shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-100/70">
                    {fact.label}
                  </span>
                  <span className="text-sm text-slate-200">{fact.value}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={0.06} className="glass-card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/90">
                Leadership
              </p>
              <div className="mt-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-200/30 bg-cyan-300/10 font-mono text-lg font-semibold text-cyan-100">
                  {founderInitials}
                </div>
                <h2 className="mt-3 text-xl font-semibold text-white">
                  {siteConfig.founder}
                </h2>
                <p className="mt-1 text-sm font-medium text-cyan-100/80">
                  Founder &amp; Principal
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-300/90">
                  Organizer and principal of {siteConfig.legalName}, overseeing the
                  strategic direction of the enterprise group across all{" "}
                  {sectors.length} operating sectors, with primary focus on
                  cross-border mining operations in India.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="glass-card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/90">
                Enterprise Structure
              </p>
              <ul className="mt-4 space-y-2.5">
                {[
                  "US-incorporated Wyoming LLC",
                  "Cross-border operational governance",
                  "Mining-led diversified portfolio",
                  `${sectors.length} integrated sectors under one enterprise model`,
                  "Long-horizon investment and development mandate",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-slate-300/90"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.12} className="mt-10">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {credibilityStats.map((stat) => (
              <div key={stat.label} className="glass-card p-4 text-center">
                <p className="font-mono text-2xl font-semibold text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-slate-300/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </main>
  );
}
```

- [ ] **Step 3: Verify build passes**

```bash
npm run build
```

- [ ] **Step 4: Visually verify**

Run `npm run dev`, open `http://localhost:3000/about`. Confirm:
- Company facts table renders correctly (8 rows)
- Leadership card shows founder name, initials avatar, and title
- Enterprise Structure bullet list renders
- 4-cell stats grid at the bottom (WY, 2025, 08, Active)
- "About" appears in the main nav (inherited from layout via siteConfig.nav update in Task 1)

- [ ] **Step 5: Commit**

```bash
git add app/about/page.tsx app/components/about-content.tsx
git commit -m "feat: add About page with company identity, leadership card, and credibility stats"
```

---

### Task 9: Create Insights placeholder page

**Files:**
- Create: `app/insights/page.tsx`
- Create: `app/components/insights-content.tsx`

**Interfaces:**
- Consumes: `FadeIn`, `Reveal` from `scroll-reveal`
- Produces: `/insights` route with 3 article placeholder cards, "Coming Soon" badges

- [ ] **Step 1: Create `app/insights/page.tsx`**

```tsx
import type { Metadata } from "next";
import InsightsContent from "../components/insights-content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Strategic perspectives on mining, energy transition, and enterprise infrastructure from Omnisphere Enterprises LLC.",
  alternates: {
    canonical: "/insights",
  },
};

export default function InsightsPage() {
  return <InsightsContent />;
}
```

- [ ] **Step 2: Create `app/components/insights-content.tsx`**

```tsx
"use client";

import { FadeIn, Reveal } from "./scroll-reveal";

const articles = [
  {
    title: "Mining in India: Regulatory Landscape and Strategic Opportunity",
    category: "Mining",
    excerpt:
      "India's mineral sector is undergoing significant regulatory evolution, opening new pathways for organised, enterprise-led extraction programs. Understanding the licensing framework is the first step toward durable operational presence.",
  },
  {
    title: "Energy Storage and the Industrial Transition",
    category: "Battery Technology",
    excerpt:
      "Industrial facilities are increasingly integrating on-site battery storage to stabilise demand peaks and reduce grid dependency. The shift is accelerating where electrification mandates and operational continuity intersect.",
  },
  {
    title: "Building Enterprise Infrastructure Across Sectors",
    category: "Digital Infrastructure",
    excerpt:
      "Multi-sector enterprises require a connective digital layer that makes diverse operations legible to leadership in real time. Network resilience and edge computing are becoming foundational, not optional.",
  },
];

export default function InsightsContent() {
  return (
    <main className="section-pad grid-overlay relative overflow-hidden">
      <div className="site-shell relative z-10">
        <FadeIn delay={0.05} className="mb-10 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/90">
            Insights
          </p>
          <h1 className="text-balance max-w-[18ch] font-mono text-4xl uppercase leading-tight text-white md:text-6xl">
            Perspectives on industry and enterprise.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-slate-200/90">
            Strategic perspectives on the sectors, markets, and operational
            challenges that define the Omnisphere portfolio.
          </p>
        </FadeIn>

        <div className="grid gap-4 md:grid-cols-3">
          {articles.map((article, index) => (
            <Reveal key={article.title} delay={0.06 * index} className="glass-card p-6">
              <span className="inline-block rounded-full border border-cyan-200/25 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100/90">
                {article.category}
              </span>
              <h2 className="mt-3 text-base font-semibold leading-snug text-white">
                {article.title}
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-300/90">
                {article.excerpt}
              </p>
              <div className="mt-4">
                <span className="inline-block rounded-full border border-slate-300/25 px-3 py-1.5 text-xs text-slate-400">
                  Coming Soon
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
```

- [ ] **Step 3: Verify build passes**

```bash
npm run build
```

- [ ] **Step 4: Visually verify**

Run `npm run dev`, open `http://localhost:3000/insights`. Confirm:
- 3 article cards render in a 3-column grid on desktop
- Each card has category badge, title, excerpt, and "Coming Soon" badge
- Page heading and intro paragraph look correct
- "Insights" appears in footer links (inherited from Task 3)

- [ ] **Step 5: Commit**

```bash
git add app/insights/page.tsx app/components/insights-content.tsx
git commit -m "feat: add Insights placeholder page with three article cards and Coming Soon badges"
```

---

### Task 10: Final verification

**Files:** None modified

- [ ] **Step 1: Run a clean production build**

```bash
npm run build
```

Expected output: all pages listed, no TypeScript errors, no missing module warnings. You should see routes including:
```
/          (home)
/about
/contact
/insights
/products
/sectors
/sectors/[slug]  (×8 static pages)
```

- [ ] **Step 2: Spot-check all new routes**

Run `npm run dev` and verify each URL:

| URL | What to check |
|---|---|
| `http://localhost:3000` | Credibility strip visible, Mining card has left accent, Enterprise Pulse shows 4 stats |
| `http://localhost:3000/about` | Company facts table, leadership card with initials avatar, 4 credibility stats at bottom |
| `http://localhost:3000/contact` | Address block visible (no email addresses), form still submits |
| `http://localhost:3000/insights` | 3 article cards, "Coming Soon" badges |
| `http://localhost:3000/sectors/mining` | Updated copy with India-specific language |
| View page source on any page | JSON-LD `<script type="application/ld+json">` present |
| Footer on any page | Address line visible: `Omnisphere Enterprises LLC · 1910 Thomes Ave...` |

- [ ] **Step 3: Verify sitemap**

Open `http://localhost:3000/sitemap.xml`. Confirm it lists: `/`, `/about`, `/sectors`, `/products`, `/contact`, `/insights`, and all 8 `/sectors/[slug]` routes.

- [ ] **Step 4: Verify robots.txt**

Open `http://localhost:3000/robots.txt`. Confirm it shows `Allow: /` and the correct sitemap URL.

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "chore: final verification pass — all routes build and render correctly"
```
