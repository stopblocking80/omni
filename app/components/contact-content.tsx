"use client";

import * as Separator from "@radix-ui/react-separator";
import { Reveal } from "./scroll-reveal";

export default function ContactContent() {
  return (
    <main className="section-pad grid-overlay relative overflow-hidden">
      <div className="site-shell relative z-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/90">
            Contact Us
          </p>
          <h1 className="text-balance max-w-[14ch] font-mono text-4xl uppercase leading-tight text-white md:text-6xl">
            Let&apos;s start a strategic conversation.
          </h1>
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
        </Reveal>

        <Reveal delay={0.12} className="glass-card p-6">
          <form className="space-y-4">
            <label className="grid gap-2 text-sm font-medium text-slate-100">
              Full Name
              <input
                type="text"
                name="name"
                placeholder="Jane Doe"
                className="rounded-xl border border-slate-300/25 bg-white/5 px-3.5 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-200/45"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-100">
              Email
              <input
                type="email"
                name="email"
                placeholder="jane@company.com"
                className="rounded-xl border border-slate-300/25 bg-white/5 px-3.5 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-200/45"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-100">
              Company
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                className="rounded-xl border border-slate-300/25 bg-white/5 px-3.5 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-200/45"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-100">
              Message
              <textarea
                name="message"
                rows={5}
                placeholder="Tell us about your inquiry..."
                className="rounded-xl border border-slate-300/25 bg-white/5 px-3.5 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-200/45"
              />
            </label>
            <button
              type="button"
              className="inline-flex rounded-full bg-gradient-to-r from-cyan-300 to-cyan-200 px-6 py-3 text-sm font-semibold uppercase tracking-[0.13em] text-slate-950 transition hover:-translate-y-0.5"
            >
              Send Inquiry
            </button>
          </form>
        </Reveal>
      </div>
    </main>
  );
}
