"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { siteConfig } from "../lib/site";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-300/15 bg-slate-950/70 backdrop-blur-xl">
      <div className="site-shell flex min-h-18 items-center justify-between gap-4 py-2">
        <Link
          href="/"
          className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.17em] text-slate-100 transition hover:text-cyan-200 sm:text-sm"
        >
          <span className="relative h-4 w-4 rounded-full border border-slate-200/45 bg-gradient-to-br from-white via-cyan-200 to-cyan-400 shadow-[0_0_20px_rgba(103,232,249,0.5)]" />
          <span>{siteConfig.name}</span>
        </Link>

        <NavigationMenu.Root>
          <NavigationMenu.List className="flex items-center gap-2">
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href;
              return (
                <NavigationMenu.Item key={item.href}>
                  <NavigationMenu.Link asChild active={active}>
                    <Link
                      href={item.href}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition sm:text-sm ${
                        active
                          ? "border-cyan-200/40 bg-cyan-300/15 text-cyan-100"
                          : "border-slate-300/20 bg-white/5 text-slate-200 hover:border-cyan-200/35 hover:text-cyan-100"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              );
            })}
          </NavigationMenu.List>
        </NavigationMenu.Root>
      </div>
    </header>
  );
}
