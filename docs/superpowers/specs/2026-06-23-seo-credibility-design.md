# SEO Strengthening & Credibility Refinement — Design Spec
**Date:** 2026-06-23
**Project:** Omnisphere Enterprises LLC website (`omni-website`)
**Goal:** Strengthen SEO and refine the site to support a ~$30,000 sale to a real operating business

---

## Context

Omnisphere Enterprises LLC is a Wyoming-incorporated, multi-sector enterprise with mining operations in India. The website serves two simultaneous goals:

1. **Investor-grade credibility** — partners, investors, and banks should land on the site and immediately trust the company is legitimate, structured, and professionally operated.
2. **Contact conversion** — serious inquiries (partnerships, investment discussions, operational consulting) routed through the contact form.

**Business facts:**
- Legal name: Omnisphere Enterprises LLC
- Formation date: March 13, 2025
- Wyoming file number: 2025-001633427
- Registered address: 1910 Thomes Ave, Cheyenne, WY 82001 (via Incorp Services, Inc.)
- Principal/Founder: Jagan Mohan Reddy Pagidela
- Primary sector: Mining (operations in India)
- Total sectors: 8

---

## Section 1: Technical SEO Fixes

### 1.1 JSON-LD Organization Schema
Add `Organization` structured data to `app/layout.tsx` inside a `<script type="application/ld+json">` tag.

Fields:
- `@type`: `Organization`
- `name`: Omnisphere Enterprises LLC
- `url`: https://omnisphere-enterprises.com
- `address`: 1910 Thomes Ave, Cheyenne, WY 82001, US
- `foundingDate`: 2025-03-13
- `description`: site description from `siteConfig`
- `sameAs`: (leave empty array for now, add social profiles later)

### 1.2 Per-Page Metadata
Each route gets its own `export const metadata` with a unique `title` and `description`:

| Route | Title | Description |
|---|---|---|
| `/about` | About Omnisphere Enterprises | Wyoming-incorporated multi-sector enterprise led by Jagan Mohan Reddy Pagidela. Mining-led portfolio with operations in India. |
| `/sectors` | Industry Sectors | Overview of 8 integrated sectors including mining, smart agriculture, battery technology, drones, IT, and more. |
| `/sectors/mining` | Mining Operations — India | US-incorporated mining enterprise with cross-border resource extraction programs in India. Strategic reserves, operational resilience. |
| `/sectors/[slug]` | `{sector.name}` sector page | Dynamic per-sector description pulling from `sector.overview` |
| `/products` | Products & Services | Industrial products and services including IoT sensor kits, drone inspection, battery modules, and enterprise IT consulting. |
| `/contact` | Contact Omnisphere Enterprises | Reach Omnisphere Enterprises for partnership inquiries, investment discussions, or operational consulting. |
| `/insights` | Insights & Perspectives | Industry perspectives on mining, energy transition, and enterprise infrastructure from Omnisphere Enterprises. |

### 1.3 Canonical Tags
Add per-page canonical `alternates.canonical` to every route's metadata export. Currently only the homepage has one.

### 1.4 Sitemap Update
Add `/products` and `/about` and `/insights` to `app/sitemap.ts`:
- `/products` → priority 0.8, changeFrequency: monthly
- `/about` → priority 0.85, changeFrequency: monthly
- `/insights` → priority 0.75, changeFrequency: weekly

### 1.5 Robots Verification
Confirm `app/robots.ts` allows all key routes and disallows nothing it shouldn't.

### 1.6 Manifest Update
Update `app/manifest.ts` with real `name`, `short_name`, `description`, and `theme_color` matching the site's cyan/slate palette.

---

## Section 2: New Pages

### 2.1 `/about` — Company Page
**File:** `app/about/page.tsx` + `app/components/about-content.tsx`

**Layout:** Two-column on desktop, stacked on mobile.

**Left column — Company Identity:**
- Company name: Omnisphere Enterprises LLC
- Formation: March 2025, Wyoming
- File #: 2025-001633427
- Registered: 1910 Thomes Ave, Cheyenne, WY 82001
- Mission statement (derived from existing tagline + description)
- 8 integrated sectors, mining-led
- Operations spanning the US and India

**Right column — Leadership:**
- Single `glass-card` for Jagan Mohan Reddy Pagidela
- Title: Founder & Principal
- No photo required — name + title + short role description

**Stats row (below columns):**
- Wyoming LLC · Est. March 2025 · 8 Integrated Sectors · Mining-Led Portfolio

**Metadata:** Unique title + description (see Section 1.2 table).

### 2.2 `/insights` — Blog Placeholder
**File:** `app/insights/page.tsx` + `app/components/insights-content.tsx`

**Purpose:** Signals content authority to Google and thought-leadership posture to investors. No real articles yet — placeholder cards with realistic titles.

**Layout:** Page heading + intro paragraph + 3 article cards in a grid.

**Placeholder articles:**
1. "Mining in India: Regulatory Landscape and Strategic Opportunity" — Mining category
2. "Energy Storage and the Industrial Transition" — Battery Technology category
3. "Building Enterprise Infrastructure Across Sectors" — Digital Infrastructure category

Each card: title, category tag, short excerpt (2 sentences), "Coming Soon" badge instead of a link. Clean, professional, not obviously placeholder.

---

## Section 3: Content & Copy Refinements

### 3.1 Footer
Add a second line below the existing footer content:

> Omnisphere Enterprises LLC · 1910 Thomes Ave, Cheyenne, WY 82001 · Wyoming LLC #2025-001633427 · Est. 2025

Style: `text-xs text-slate-400/70` — subtle but present for NAP consistency and due-diligence trust.

### 3.2 Contact Page
**File:** `app/components/contact-content.tsx`

Add above the existing form:
- Company name + address block
- Framing line: "Reach us for partnership inquiries, investment discussions, or operational consulting."

### 3.3 Mining Sector Page Copy
**File:** `app/lib/sectors.ts` — update mining sector entry.

Tighten `overview` and `capabilities` to include India-specific language:
- "cross-border resource development"
- "India-based extraction operations"
- "international mining programs under US enterprise governance"

This gives the page real keyword density for searches like "mining company India Wyoming" and "US-incorporated mining operations India".

### 3.4 Homepage Description
Update `siteConfig.description` in `app/lib/site.ts` to elevate mining as the lead sector while keeping the multi-sector framing:

> "Omnisphere Enterprises LLC is a Wyoming-incorporated enterprise group with mining operations in India and diversified capabilities across smart agriculture, battery technology, digital infrastructure, drones, information technology, mechanical engineering, and real estate."

### 3.5 Homepage Keywords
Expand `siteConfig.keywords` to include:
- "Wyoming LLC"
- "mining company India"
- "US mining enterprise"
- "industrial holding company"
- "Omnisphere Enterprises LLC"
- "Jagan Mohan Reddy Pagidela"

---

## Section 4: Design Polish

### 4.1 Navigation
Add **About** to main nav and footer links.

New main nav order: Home → About → Sectors → Products → Contact

Insights is footer-only until it has real articles — adding it to the primary nav while it's a placeholder would undermine credibility.

`app/lib/site.ts` nav array update + footer links in `app/layout.tsx`.

### 4.2 Homepage Credibility Strip
Add a slim strip section between the Sectors grid and the Strategy Cards:

```
Wyoming LLC  ·  Est. March 2025  ·  8 Integrated Sectors  ·  Mining-Led Portfolio
```

Style: centered, monospace text, `text-cyan-100/70`, separator dots, full-width subtle border above and below. Signals institutional substance at a glance.

### 4.3 Homepage Enterprise Pulse Stats
Add a 4th stat card to the "Enterprise Pulse" aside:
- Value: `2025`
- Label: "Year of incorporation, Wyoming LLC."

### 4.4 Mining Card Visual Distinction
On the homepage sectors grid (first 4 cards), give the Mining card a subtle left border accent in cyan to signal it as the primary sector — `border-l-2 border-cyan-400/60` — without breaking the grid's visual consistency.

### 4.5 About Page in Footer
Add About and Insights links to the footer link row alongside the existing Home / Sectors / Products / Contact links.

---

## Files Affected

| File | Change |
|---|---|
| `app/layout.tsx` | JSON-LD schema, nav update, footer address + legal line |
| `app/lib/site.ts` | Updated description, keywords, nav array |
| `app/lib/sectors.ts` | Mining sector copy update |
| `app/sitemap.ts` | Add /products, /about, /insights |
| `app/robots.ts` | Verify + update if needed |
| `app/manifest.ts` | Real name, description, theme_color |
| `app/page.tsx` | Metadata, credibility strip, Enterprise Pulse 4th stat, Mining card accent |
| `app/components/landing-content.tsx` | Credibility strip, Mining card accent, stat update |
| `app/about/page.tsx` | New — metadata |
| `app/components/about-content.tsx` | New — full About page content |
| `app/insights/page.tsx` | New — metadata |
| `app/components/insights-content.tsx` | New — insights placeholder |
| `app/contact/page.tsx` | Metadata |
| `app/components/contact-content.tsx` | Address + framing line above form |
| `app/sectors/page.tsx` | Metadata |
| `app/sectors/[slug]/page.tsx` | Per-sector metadata, canonical |
| `app/products/page.tsx` | Metadata |

---

## Out of Scope
- Real blog articles (placeholder only)
- Google Business Profile setup (manual action, outside codebase)
- Social media profiles / `sameAs` links (no profiles provided)
- Phone number (none available)
- Real team photos

---

## Success Criteria
- Google Search Console can read Organization schema with real address
- Every page has unique title + description metadata
- `/about` loads with real company details and leadership card
- Footer shows NAP address + LLC registration number on every page
- Mining sector page targets India-specific search terms
- Sitemap includes all 7 routes
- Site feels institutional, not template-built, to any investor or partner reviewing it
