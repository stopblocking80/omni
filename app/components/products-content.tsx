"use client";

import { useState } from "react";
import * as Separator from "@radix-ui/react-separator";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./scroll-reveal";
import { PRODUCTS, getCategories, type Product } from "../lib/products";

function ProductCard({ product }: { product: Product }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="glass-card flex h-full flex-col overflow-hidden"
    >
      <div className="border-b border-slate-300/15 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-100/80">
                {product.category}
              </p>
              {product.badge && (
                <span className="rounded-full bg-amber-300/20 px-2 py-0.5 text-xs font-semibold text-amber-200">
                  {product.badge}
                </span>
              )}
            </div>
            <h3 className="mt-2 text-lg font-semibold text-white">
              {product.name}
            </h3>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {product.description}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <ul className="flex-1 space-y-2">
          {product.features.map((feature, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-sm text-slate-200"
            >
              <svg
                className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-300"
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
              {feature}
            </li>
          ))}
        </ul>

        {product.externalUrl ? (
          <a
            href={product.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 block w-full rounded-full border border-slate-200/30 bg-white/5 px-6 py-3 text-center text-sm font-semibold uppercase tracking-[0.12em] text-slate-200 transition hover:bg-white/10"
          >
            Visit Site ↗
          </a>
        ) : (
          <a
            href={`/contact?type=services&sector=${encodeURIComponent(product.category)}`}
            className="mt-5 block w-full rounded-full border border-cyan-200/35 bg-cyan-300/12 px-6 py-3 text-center text-sm font-semibold uppercase tracking-[0.12em] text-cyan-100 transition hover:bg-cyan-300/20"
          >
            Enquire
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function ProductsContent() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = getCategories();
  const filteredProducts = selectedCategory
    ? PRODUCTS.filter((p) => p.category === selectedCategory)
    : PRODUCTS;

  return (
    <main className="section-pad grid-overlay relative overflow-hidden">
      <div className="site-shell relative z-10">
        <Reveal className="mb-8 max-w-4xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/90">
            Our Products
          </p>
          <h1 className="text-balance font-mono text-4xl uppercase leading-tight text-white md:text-6xl">
            Enterprise solutions built for scale.
          </h1>
          <p className="max-w-3xl text-base leading-8 text-slate-200/90 md:text-lg">
            Explore our range of products and services designed to support
            industrial operations, digital transformation, and strategic growth
            across sectors.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                selectedCategory === null
                  ? "border-cyan-200/50 bg-cyan-300/20 text-cyan-100"
                  : "border-slate-300/20 bg-white/5 text-slate-300 hover:border-cyan-200/30 hover:text-cyan-100"
              }`}
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  selectedCategory === category
                    ? "border-cyan-200/50 bg-cyan-300/20 text-cyan-100"
                    : "border-slate-300/20 bg-white/5 text-slate-300 hover:border-cyan-200/30 hover:text-cyan-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        <Separator.Root className="mb-8 h-px w-full bg-slate-300/20" decorative />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <Reveal key={product.id} delay={0.06 * index}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-lg text-slate-400">
              No products found in this category.
            </p>
          </div>
        )}

        <Reveal delay={0.15} className="mt-12">
          <div className="glass-card p-6 md:p-8">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-white md:text-2xl">
                  Need a Custom Solution?
                </h2>
                <p className="max-w-2xl text-sm text-slate-300 md:text-base">
                  Our enterprise team can work with you to design and implement
                  tailored solutions for your specific operational requirements.
                </p>
              </div>
              <a
                href="/contact?type=services"
                className="inline-flex shrink-0 rounded-full border border-cyan-200/35 bg-cyan-300/12 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-cyan-100 transition hover:bg-cyan-300/20"
              >
                Contact Us
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
