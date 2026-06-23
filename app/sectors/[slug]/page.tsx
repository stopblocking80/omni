import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SectorDetailContent from "../../components/sector-detail-content";
import { getSectorBySlug, sectors } from "../../lib/sectors";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return sectors.map((sector) => ({ slug: sector.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSectorBySlug(slug);

  if (!sector) {
    return {
      title: "Sector Not Found",
    };
  }

  return {
    title: sector.name,
    description: sector.overview,
    alternates: {
      canonical: `/sectors/${sector.slug}`,
    },
  };
}

export default async function SectorDetailPage({ params }: Props) {
  const { slug } = await params;
  const sector = getSectorBySlug(slug);

  if (!sector) {
    notFound();
  }

  return <SectorDetailContent sector={sector} />;
}
