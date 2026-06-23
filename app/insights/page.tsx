import type { Metadata } from "next";
import InsightsContent from "../components/insights-content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Strategic perspectives on mining, energy transition, and enterprise infrastructure from Omnisphere Enterprises LLC.",
  alternates: {
    canonical: "/insights",
  },
};

export default function InsightsPage() {
  return <InsightsContent />;
}
