"use client";

import { useMemo } from "react";
import Link from "next/link";
import * as Separator from "@radix-ui/react-separator";
import { motion } from "framer-motion";
import { type Sector } from "../lib/sectors";
import { Reveal } from "./scroll-reveal";

type TransitionPayload = {
  slug?: string;
  mode?: string;
};

const transitionEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SectorDetailContent({ sector }: { sector: Sector }) {
  const enterMode = useMemo<"default" | "edge-circle-left">(() => {
    if (typeof window === "undefined") {
      return "default";
    }

    const raw = sessionStorage.getItem("omni-sector-transition");
    if (!raw) {
      return "default";
    }

    sessionStorage.removeItem("omni-sector-transition");

    try {
      const parsed = JSON.parse(raw) as TransitionPayload;
      if (parsed.slug === sector.slug && parsed.mode === "edge-circle-left") {
        return "edge-circle-left";
      }
    } catch {
      if (raw === sector.slug) {
        return "edge-circle-left";
      }
    }

    return "default";
  }, [sector.slug]);

  return (
    <main className="section-pad grid-overlay relative overflow-hidden">
      {enterMode === "edge-circle-left" ? (
        <motion.div
          className="pointer-events-none fixed left-[-170px] top-1/2 z-[70] h-[340px] w-[340px] -translate-y-1/2 rounded-full border border-cyan-200/55 bg-[linear-gradient(180deg,rgba(103,232,249,0.2),rgba(12,26,52,0.85))] shadow-[0_0_90px_rgba(103,232,249,0.55)]"
          initial={{ scale: 1, opacity: 1 }}
          animate={{ scale: 10, opacity: 0 }}
          transition={{ duration: 0.92, ease: transitionEase }}
        />
      ) : null}

      <motion.div
        initial={
          enterMode === "edge-circle-left"
            ? {
                opacity: 0,
                y: 10,
              }
            : {
                opacity: 0,
                y: 14,
              }
        }
        animate={
          {
            opacity: 1,
            y: 0,
          }
        }
        transition={{
          duration: enterMode === "edge-circle-left" ? 0.34 : 0.95,
          delay: enterMode === "edge-circle-left" ? 0.12 : 0,
          ease: transitionEase,
        }}
        className="relative z-10 w-full"
      >
        <motion.div
          initial={enterMode === "edge-circle-left" ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: enterMode === "edge-circle-left" ? 0.25 : 0,
            delay: enterMode === "edge-circle-left" ? 0.16 : 0,
            ease: "easeOut",
          }}
          className="site-shell space-y-10"
        >
          <Reveal className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/90">
            Sector Detail
          </p>
          <h1 className="text-balance max-w-[16ch] font-mono text-4xl uppercase leading-tight text-white md:text-6xl">
            {sector.name}
          </h1>
          <p className="max-w-4xl text-base leading-8 text-slate-200/90 md:text-lg">
            {sector.overview}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/sectors"
              className="rounded-full border border-slate-300/30 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
            >
              Back to sectors
            </Link>
            <Link
              href={`/contact?sector=${sector.slug}&type=partnership`}
              className="rounded-full bg-gradient-to-r from-cyan-300 to-cyan-200 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
            >
              Discuss this sector
            </Link>
          </div>
          </Reveal>

          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal className="glass-card p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100/90">
              Core Focus
            </p>
            <Separator.Root className="my-4 h-px w-full bg-slate-300/20" decorative />
            <ul className="grid gap-2.5 text-sm text-slate-200">
              {sector.focus.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-slate-300/20 bg-white/5 px-3 py-2"
                >
                  {item}
                </li>
              ))}
            </ul>
            </Reveal>

            <Reveal delay={0.08} className="glass-card p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100/90">
              Capability Stack
            </p>
            <Separator.Root className="my-4 h-px w-full bg-slate-300/20" decorative />
            <ul className="grid gap-2.5 text-sm leading-7 text-slate-200">
              {sector.capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            </Reveal>
          </div>

          <Reveal className="glass-card p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100/90">
            Strategic Outcomes
          </p>
          <Separator.Root className="my-4 h-px w-full bg-slate-300/20" decorative />
          <div className="grid gap-3 md:grid-cols-3">
            {sector.outcomes.map((item) => (
              <article
                key={item}
                className="rounded-xl border border-slate-300/20 bg-white/5 p-4 text-sm leading-7 text-slate-200"
              >
                {item}
              </article>
            ))}
          </div>
          </Reveal>
        </motion.div>
      </motion.div>
    </main>
  );
}
