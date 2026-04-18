import { Suspense } from "react";
import ContactContent from "../components/contact-content";

export const metadata = {
  title: "Contact",
  description:
    "Contact Omnisphere Enterprises for partnerships, business inquiries, and enterprise collaboration opportunities.",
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
