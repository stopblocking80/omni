import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://omnisphere-enterprises.com"),
  title: "Omnisphere Enterprises | Engineered Across Critical Sectors",
  description:
    "Omnisphere Enterprises unifies mining, smart agriculture, battery technology, telecom, drones, IT, mechanical engineering, and real estate into one future-facing industrial group.",
  openGraph: {
    title: "Omnisphere Enterprises",
    description:
      "A multi-sector enterprise building physical and digital infrastructure for the next industrial era.",
    url: "https://omnisphere-enterprises.com",
    siteName: "Omnisphere Enterprises",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Omnisphere Enterprises",
    description:
      "A multi-sector enterprise building physical and digital infrastructure for the next industrial era.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
