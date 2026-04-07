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
  return <ContactContent />;
}
