import type { Metadata } from "next";
import AboutContent from "../components/about-content";
import { siteConfig } from "../lib/site";

export const metadata: Metadata = {
  title: { absolute: "About Omnisphere Enterprises" },
  description: `${siteConfig.legalName} is a Wyoming-incorporated enterprise group led by ${siteConfig.founder}, with mining operations in India and a diversified portfolio across 8 integrated sectors.`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
