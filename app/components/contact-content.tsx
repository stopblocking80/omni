"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import * as Separator from "@radix-ui/react-separator";
import { Reveal } from "./scroll-reveal";
import { sectors } from "../lib/sectors";
import { siteConfig } from "../lib/site";

type FormState = {
  name: string;
  email: string;
  company: string;
  sector: string;
  subject: string;
  message: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

const inquiryTypes = [
  { value: "general", label: "General Inquiry" },
  { value: "partnership", label: "Partnership Opportunity" },
  { value: "investment", label: "Investment Discussion" },
  { value: "technical", label: "Technical Consultation" },
  { value: "services", label: "Services & Products" },
];

function generateSubjectFromSector(sectorSlug: string, inquiryType: string): string {
  const sector = sectors.find((s) => s.slug === sectorSlug);
  if (!sector) return "";

  const inquiryLabel =
    inquiryTypes.find((t) => t.value === inquiryType)?.label || "Inquiry";

  return `${inquiryLabel} - ${sector.name} Sector`;
}

export default function ContactContent() {
  const searchParams = useSearchParams();

  const [formState, setFormState] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    sector: "",
    subject: "",
    message: "",
  });

  const [inquiryType, setInquiryType] = useState("general");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Initialize from URL params on mount
  useEffect(() => {
    const sectorParam = searchParams.get("sector");
    const typeParam = searchParams.get("type");

    if (sectorParam) {
      const sector = sectors.find((s) => s.slug === sectorParam);
      if (sector) {
        const newInquiryType = typeParam || "general";
        setFormState((prev) => ({
          ...prev,
          sector: sectorParam,
          subject: generateSubjectFromSector(sectorParam, newInquiryType),
        }));
        setInquiryType(newInquiryType);
      }
    }
  }, [searchParams]);

  // Update subject when sector or inquiry type changes
  const handleSectorChange = (sectorSlug: string) => {
    setFormState((prev) => ({
      ...prev,
      sector: sectorSlug,
      subject: sectorSlug
        ? generateSubjectFromSector(sectorSlug, inquiryType)
        : prev.subject,
    }));
  };

  const handleInquiryTypeChange = (type: string) => {
    setInquiryType(type);
    if (formState.sector) {
      setFormState((prev) => ({
        ...prev,
        subject: generateSubjectFromSector(formState.sector, type),
      }));
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isFormValid =
    formState.name.trim() !== "" &&
    validateEmail(formState.email) &&
    formState.message.trim() !== "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setStatus("submitting");

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setStatus("success");
    setFormState({
      name: "",
      email: "",
      company: "",
      sector: "",
      subject: "",
      message: "",
    });
    setTouched({});

    // Reset success message after 5 seconds
    setTimeout(() => setStatus("idle"), 5000);
  };

  const selectedSector = sectors.find((s) => s.slug === formState.sector);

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

          {/* Sector Quick Links */}
          <div className="pt-4">
            <p className="mb-3 text-sm font-semibold text-slate-100">
              Quick contact by sector:
            </p>
            <div className="flex flex-wrap gap-2">
              {sectors.map((sector) => (
                <button
                  key={sector.slug}
                  type="button"
                  onClick={() => handleSectorChange(sector.slug)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                    formState.sector === sector.slug
                      ? "border-cyan-200/50 bg-cyan-300/20 text-cyan-100"
                      : "border-slate-300/20 bg-white/5 text-slate-300 hover:border-cyan-200/30 hover:text-cyan-100"
                  }`}
                >
                  {sector.name}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="glass-card p-6">
          {status === "success" ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-cyan-300/20">
                <svg
                  className="h-8 w-8 text-cyan-200"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">
                Message Sent Successfully
              </h3>
              <p className="max-w-sm text-sm text-slate-300">
                Thank you for reaching out. Our team will review your inquiry and
                respond within 1-2 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Selected Sector Banner */}
              {selectedSector && (
                <div className="rounded-xl border border-cyan-200/25 bg-cyan-300/10 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-cyan-100">
                        {selectedSector.name} Sector
                      </p>
                      <p className="mt-1 text-xs text-slate-300">
                        {selectedSector.summary.slice(0, 80)}...
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSectorChange("")}
                      className="text-slate-400 transition hover:text-white"
                      aria-label="Clear sector selection"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-slate-100">
                  Full Name *
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur("name")}
                    placeholder="Jane Doe"
                    className={`rounded-xl border bg-white/5 px-3.5 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-200/45 ${
                      touched.name && !formState.name.trim()
                        ? "border-red-400/50"
                        : "border-slate-300/25"
                    }`}
                  />
                  {touched.name && !formState.name.trim() && (
                    <span className="text-xs text-red-400">Name is required</span>
                  )}
                </label>
                <label className="grid gap-2 text-sm font-medium text-slate-100">
                  Email *
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur("email")}
                    placeholder="jane@company.com"
                    className={`rounded-xl border bg-white/5 px-3.5 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-200/45 ${
                      touched.email && !validateEmail(formState.email)
                        ? "border-red-400/50"
                        : "border-slate-300/25"
                    }`}
                  />
                  {touched.email && !validateEmail(formState.email) && (
                    <span className="text-xs text-red-400">
                      Valid email is required
                    </span>
                  )}
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-slate-100">
                  Company
                  <input
                    type="text"
                    name="company"
                    value={formState.company}
                    onChange={handleInputChange}
                    placeholder="Company Name"
                    className="rounded-xl border border-slate-300/25 bg-white/5 px-3.5 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-200/45"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium text-slate-100">
                  Inquiry Type
                  <select
                    value={inquiryType}
                    onChange={(e) => handleInquiryTypeChange(e.target.value)}
                    className="rounded-xl border border-slate-300/25 bg-white/5 px-3.5 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-200/45"
                  >
                    {inquiryTypes.map((type) => (
                      <option
                        key={type.value}
                        value={type.value}
                        className="bg-slate-900"
                      >
                        {type.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="grid gap-2 text-sm font-medium text-slate-100">
                Subject
                <input
                  type="text"
                  name="subject"
                  value={formState.subject}
                  onChange={handleInputChange}
                  placeholder="Subject of your inquiry"
                  className="rounded-xl border border-slate-300/25 bg-white/5 px-3.5 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-200/45"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-100">
                Message *
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleInputChange}
                  onBlur={() => handleBlur("message")}
                  rows={5}
                  placeholder="Tell us about your inquiry..."
                  className={`rounded-xl border bg-white/5 px-3.5 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-200/45 ${
                    touched.message && !formState.message.trim()
                      ? "border-red-400/50"
                      : "border-slate-300/25"
                  }`}
                />
                {touched.message && !formState.message.trim() && (
                  <span className="text-xs text-red-400">Message is required</span>
                )}
              </label>

              <button
                type="submit"
                disabled={!isFormValid || status === "submitting"}
                className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-300 to-cyan-200 px-6 py-3 text-sm font-semibold uppercase tracking-[0.13em] text-slate-950 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {status === "submitting" ? (
                  <>
                    <svg
                      className="-ml-1 mr-2 h-4 w-4 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Sending...
                  </>
                ) : (
                  "Send Inquiry"
                )}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </main>
  );
}
