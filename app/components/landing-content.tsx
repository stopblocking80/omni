"use client";

import Link from "next/link";
import * as Separator from "@radix-ui/react-separator";
import { sectors } from "../lib/sectors";
import { siteConfig } from "../lib/site";
import { FadeIn, Reveal } from "./scroll-reveal";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";

const highlights = [
  { value: "08", label: "Core sectors integrated under one enterprise system." },
  { value: "24/7", label: "Industrial and digital operations mindset." },
  { value: "01", label: "Unified strategy with long-horizon discipline." },
  { value: "2025", label: "Year of incorporation, Wyoming LLC." },
];

const strategyCards = [
  {
    title: "Platform Coherence",
    body: "Every business line connects to one operating model, allowing faster execution and less strategic friction.",
  },
  {
    title: "Operational Strength",
    body: "From hard assets to software systems, teams are structured around measurable uptime and delivery speed.",
  },
  {
    title: "Compounding Growth",
    body: "The portfolio is designed to build long-term capacity where infrastructure demand and technology convergence meet.",
  },
];

export default function LandingContent() {
  return (
    <main className="relative overflow-hidden">
      <HeroGeometric
        badge="Omnisphere Enterprises LLC"
        title1="Enterprise Precision"
        title2="At Global Scale"
      />
      <section className="grid-overlay relative pb-8 pt-8 md:pb-12 md:pt-10">
        <div className="pointer-events-none absolute inset-0">
          <div className="floating-dot left-[8%] top-[16%] h-3 w-3 bg-cyan-200/70" />
          <div className="floating-dot left-[72%] top-[24%] h-2 w-2 bg-amber-200/70" />
          <div className="floating-dot left-[84%] top-[62%] h-3 w-3 bg-cyan-200/70" />
          <div className="floating-dot left-[22%] top-[74%] h-2 w-2 bg-slate-200/70" />
        </div>

        <div className="site-shell relative z-10">
          <div className="grid items-center gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-7">
            <FadeIn delay={0.05} className="space-y-4">
              <p className="inline-flex rounded-full border border-cyan-200/25 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-100">
                {siteConfig.name}
              </p>
              <h1 className="text-balance max-w-[12ch] font-mono text-4xl uppercase leading-[0.96] text-white sm:text-5xl md:text-7xl">
                Enterprise precision at global scale.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-200/90 md:text-lg md:leading-8">
                {siteConfig.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/sectors"
                  className="rounded-full bg-gradient-to-r from-cyan-300 to-cyan-200 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
                >
                  Explore Sectors
                </Link>
                <Link
                  href="/products"
                  className="rounded-full border border-cyan-200/35 bg-cyan-300/12 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/20"
                >
                  View Products
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-slate-200/30 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
                >
                  Contact Team
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {sectors.slice(0, 4).map((sector) => (
                  <span
                    key={sector.slug}
                    className="rounded-full border border-slate-200/15 bg-slate-900/50 px-3 py-1.5 text-xs text-slate-200/90"
                  >
                    {sector.name}
                  </span>
                ))}
                <span className="rounded-full border border-slate-200/15 bg-slate-900/40 px-3 py-1.5 text-xs text-slate-300/90">
                  +{sectors.length - 4} more
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <aside className="glass-card p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/90">
                  Enterprise Pulse
                </p>
                <div className="mt-3 grid gap-2.5">
                  {highlights.map((item, index) => (
                    <Reveal
                      key={item.label}
                      delay={0.2 + index * 0.08}
                      className="rounded-2xl border border-slate-200/15 bg-white/5 p-3.5"
                    >
                      <p className="font-mono text-2xl text-white">{item.value}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-300/95">{item.label}</p>
                    </Reveal>
                  ))}
                </div>
              </aside>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-10">
        <div className="site-shell">
          <Reveal className="mb-4 space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/90">
              Sectors
            </p>
            <h2 className="text-balance max-w-3xl font-mono text-3xl uppercase leading-tight text-white md:text-5xl">
              Built across sectors that shape critical systems.
            </h2>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {sectors.slice(0, 4).map((sector, index) => (
              <Reveal
                key={sector.slug}
                delay={0.06 * index}
                className={`glass-card p-4${sector.slug === "mining" ? " [border-left:2px_solid_rgba(34,211,238,0.5)]" : ""}`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100/90">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white">{sector.name}</h3>
                <p className="mt-1.5 text-sm leading-[1.65] text-slate-300/95">{sector.summary}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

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

      <section className="py-8 md:py-10">
        <div className="site-shell">
          <Separator.Root className="mb-5 h-px w-full bg-slate-300/20" decorative />
          <div className="grid gap-3 lg:grid-cols-3">
            {strategyCards.map((card, index) => (
              <Reveal key={card.title} delay={0.08 * index} className="glass-card p-5">
                <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-[1.65] text-slate-300/95">{card.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15} className="mt-5">
            <Link
              href="/sectors"
              className="inline-flex rounded-full border border-cyan-200/35 bg-cyan-300/12 px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-cyan-100 transition hover:bg-cyan-300/20"
            >
              View Full Sector Directory
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
