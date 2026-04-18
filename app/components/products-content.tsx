"use client";

import { useState } from "react";
import * as Separator from "@radix-ui/react-separator";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./scroll-reveal";
import { PRODUCTS, getCategories, type Product } from "../lib/products";
import Checkout from "./checkout";

function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

function ProductCard({
  product,
  onSelect,
}: {
  product: Product;
  onSelect: (product: Product) => void;
}) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="glass-card flex h-full flex-col overflow-hidden"
    >
      {/* Header */}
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
          <div className="text-right">
            <p className="font-mono text-2xl text-white">
              {formatPrice(product.priceInCents)}
            </p>
            <p className="text-xs text-slate-400">one-time</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {product.description}
        </p>
      </div>

      {/* Features */}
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

        <button
          onClick={() => onSelect(product)}
          className="mt-5 w-full rounded-full bg-gradient-to-r from-cyan-300 to-cyan-200 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-slate-950 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-300/20"
        >
          Purchase Now
        </button>
      </div>
    </motion.article>
  );
}

function CheckoutModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="glass-card relative w-full max-w-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-300/15 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-100/80">
              Checkout
            </p>
            <h3 className="mt-1 text-lg font-semibold text-white">
              {product.name}
            </h3>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-mono text-xl text-white">
              {formatPrice(product.priceInCents)}
            </p>
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/25 text-slate-400 transition hover:bg-white/5 hover:text-white"
              aria-label="Close checkout"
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

        {/* Checkout Form */}
        <div className="max-h-[70vh] overflow-y-auto p-5">
          <Checkout productId={product.id} />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProductsContent() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);

  const categories = getCategories();
  const filteredProducts = selectedCategory
    ? PRODUCTS.filter((p) => p.category === selectedCategory)
    : PRODUCTS;

  return (
    <main className="section-pad grid-overlay relative overflow-hidden">
      <div className="site-shell relative z-10">
        {/* Header */}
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

        {/* Category Filter */}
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

        {/* Products Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <Reveal key={product.id} delay={0.06 * index}>
                <ProductCard product={product} onSelect={setCheckoutProduct} />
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

        {/* Custom Solutions CTA */}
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
                Contact Sales
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Checkout Modal */}
      <AnimatePresence>
        {checkoutProduct && (
          <CheckoutModal
            product={checkoutProduct}
            onClose={() => setCheckoutProduct(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
