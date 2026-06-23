import { Metadata } from "next";
import ProductsContent from "../components/products-content";

export const metadata: Metadata = {
  title: "Products & Services",
  description:
    "Industrial products and services from Omnisphere Enterprises LLC — IoT sensor kits, drone inspection, battery storage modules, network assessments, and enterprise IT consulting.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return <ProductsContent />;
}
