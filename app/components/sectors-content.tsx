"use client";

import { type MouseEvent, useState } from "react";
import { useRouter } from "next/navigation";
import * as Separator from "@radix-ui/react-separator";
import { AnimatePresence, motion } from "framer-motion";
import { sectors } from "../lib/sectors";
import { Reveal } from "./scroll-reveal";

type TransitionState = {
  slug: string;
  rect: { left: number; top: number; width: number; height: number };
  viewport: { width: number; height: number };
};

const transitionEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SectorsContent() {
  const router = useRouter();
  const [transitionState, setTransitionState] = useState<TransitionState | null>(null);
  const transitioningSector = transitionState
    ? sectors.find((sector) => sector.slug === transitionState.slug)
    : null;

  const openSectorPage = (slug: string, event: MouseEvent<HTMLButtonElement>) => {
    const card = event.currentTarget.closest("[data-sector-card]") as HTMLElement | null;
    if (!card) {
      router.push(`/sectors/${slug}`);
      return;
    }

    const rect = card.getBoundingClientRect();
    const viewport = { width: window.innerWidth, height: window.innerHeight };

    setTransitionState({
      slug,
      rect: {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      },
      viewport,
    });

    window.setTimeout(() => {
      sessionStorage.setItem(
        "omni-sector-transition",
        JSON.stringify({ slug, mode: "edge-circle-left" }),
      );
      router.push(`/sectors/${slug}`);
    }, 1120);
  };

  return (
    <main className="section-pad grid-overlay relative overflow-hidden">
      <AnimatePresence>
        {transitionState && transitioningSector ? (
          <motion.div
            key={transitionState.slug}
            className="pointer-events-none fixed z-[80] flex flex-col overflow-hidden border border-slate-300/25 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(12,26,52,0.7))] p-4 shadow-[0_24px_40px_rgba(2,8,23,0.44)] backdrop-blur-md"
            initial={{
              left: transitionState.rect.left,
              top: transitionState.rect.top,
              width: transitionState.rect.width,
              height: transitionState.rect.height,
              borderRadius: 24,
              opacity: 1,
            }}
            animate={{
              left: [
                transitionState.rect.left,
                transitionState.viewport.width - 170,
                -170,
              ],
              top: [
                transitionState.rect.top,
                transitionState.viewport.height / 2 - 170,
                transitionState.viewport.height / 2 - 170,
              ],
              width: [transitionState.rect.width, 340, 340],
              height: [transitionState.rect.height, 340, 340],
              borderRadius: [24, 999, 999],
              backgroundColor: [
                "rgba(12,26,52,0.72)",
                "rgba(103,232,249,0.16)",
                "rgba(103,232,249,0.16)",
              ],
              borderColor: [
                "rgba(148,163,184,0.25)",
                "rgba(165,243,252,0.55)",
                "rgba(165,243,252,0.55)",
              ],
              boxShadow: [
                "0 24px 40px rgba(2,8,23,0.44)",
                "0 0 90px rgba(103,232,249,0.55)",
                "0 0 90px rgba(103,232,249,0.55)",
              ],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.12, ease: transitionEase, times: [0, 0.42, 1] }}
          >
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut", delay: 0.02 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100/90">
                Transitioning
              </p>
              <h3 className="mt-1 text-lg font-semibold text-white">{transitioningSector.name}</h3>
              <Separator.Root className="my-3 h-px w-full bg-slate-300/20" decorative />
              <p className="text-sm leading-[1.6] text-slate-200/90">
                {transitioningSector.summary}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        animate={
          transitionState
            ? {
                x: [0, 0, -(transitionState.viewport.width + 260)],
              }
            : {
                x: 0,
              }
        }
        transition={
          transitionState
            ? { duration: 1.12, ease: transitionEase, times: [0, 0.42, 1] }
            : { duration: 0.2 }
        }
        className="site-shell relative z-10"
      >
        <Reveal className="mb-8 max-w-4xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/90">
            Sector Portfolio
          </p>
          <h1 className="text-balance font-mono text-4xl uppercase leading-tight text-white md:text-6xl">
            Eight sectors, one connected enterprise platform.
          </h1>
          <p className="max-w-3xl text-base leading-8 text-slate-200/90 md:text-lg">
            Select a sector to open its dedicated page and view the full operating
            model, capability stack, and strategic outcomes.
          </p>
        </Reveal>

        <div
          className={`grid gap-3 sm:grid-cols-2 xl:grid-cols-4 ${transitionState ? "pointer-events-none" : ""}`}
        >
            {sectors.map((sector, index) => (
              <Reveal key={sector.slug} delay={index * 0.05}>
                <motion.article
                  data-sector-card
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className={`glass-card flex h-full flex-col overflow-hidden p-4 transition-opacity duration-150 ${
                    transitionState?.slug === sector.slug ? "opacity-0" : "opacity-100"
                  }`}
                >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100/85">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-1 text-lg font-semibold text-white">{sector.name}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={(event) => openSectorPage(sector.slug, event)}
                    className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-cyan-200/35 bg-cyan-300/10 text-cyan-100 transition hover:bg-cyan-300/20"
                    aria-label={`Open ${sector.name} page`}
                  >
                    <span className="text-base font-semibold tracking-tight transition-transform group-hover:translate-x-0.5">
                      -&gt;
                    </span>
                  </button>
                </div>

                <Separator.Root className="my-3 h-px w-full bg-slate-300/20" decorative />

                <p className="text-sm leading-[1.65] text-slate-200/90">{sector.summary}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
