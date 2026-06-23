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
