import { Metadata } from "next";
import SectorsContent from "../components/sectors-content";

export const metadata: Metadata = {
  title: "Industry Sectors",
  description:
    "Omnisphere Enterprises LLC operates across 8 integrated sectors: mining (India), smart agriculture, battery technology, digital infrastructure, drones, IT, mechanical engineering, and real estate.",
  alternates: {
    canonical: "/sectors",
  },
};

export default function SectorsPage() {
  return <SectorsContent />;
}
