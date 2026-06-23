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
        <FadeIn delay={0.05} className="mb-14 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/90">
            About
          </p>
          <h1 className="text-balance max-w-[16ch] font-mono text-4xl uppercase leading-tight text-white md:text-6xl">
            Built for long-horizon enterprise.
          </h1>
        </FadeIn>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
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
                  className={`flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-6 ${
                    i < companyFacts.length - 1 ? "border-b border-slate-300/15" : ""
                  }`}
                >
                  <span className="w-[190px] shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-100/70">
                    {fact.label}
                  </span>
                  <span className="text-sm text-slate-200">{fact.value}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.06} className="glass-card p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/90">
                Leadership
              </p>
              <div className="mt-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-200/30 bg-cyan-300/10 font-mono text-lg font-semibold text-cyan-100">
                  {founderInitials}
                </div>
                <h2 className="mt-4 text-xl font-semibold text-white">
                  {siteConfig.founder}
                </h2>
                <p className="mt-1 text-sm font-medium text-cyan-100/80">
                  Founder &amp; Principal
                </p>
                <p className="mt-4 text-sm leading-7 text-slate-300/90">
                  Organizer and principal of {siteConfig.legalName}, overseeing the
                  strategic direction of the enterprise group across all{" "}
                  {sectors.length} operating sectors, with primary focus on
                  cross-border mining operations in India.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="glass-card p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/90">
                Enterprise Structure
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  "US-incorporated Wyoming LLC",
                  "Cross-border operational governance",
                  "Mining-led diversified portfolio",
                  `${sectors.length} integrated sectors under one enterprise model`,
                  "Long-horizon investment and development mandate",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-slate-300/90"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.12} className="mt-14">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {credibilityStats.map((stat) => (
              <div key={stat.label} className="glass-card p-5 text-center">
                <p className="font-mono text-2xl font-semibold text-white">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs text-slate-300/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </main>
  );
}
