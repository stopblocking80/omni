import { Metadata } from "next";
import ProductsContent from "../components/products-content";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore our range of enterprise products and services designed to support industrial operations, digital transformation, and strategic growth across sectors.",
};

export default function ProductsPage() {
  return <ProductsContent />;
}
