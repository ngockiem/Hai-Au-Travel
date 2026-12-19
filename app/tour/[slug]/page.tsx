import { notFound } from "next/navigation";
import type { Metadata } from "next";
import TourDetailClient from "@/components/TourDetailClient";
import { getTourBySlug, TOURS } from "@/lib/data";

export function generateStaticParams() {
  return TOURS.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) return { title: "Không tìm thấy tour" };

  return {
    title: tour.title,
    description: tour.subtitle,
    openGraph: {
      title: `${tour.title} | Hải Âu Travel`,
      description: tour.subtitle,
      images: [{ url: tour.image, alt: tour.imageAlt }],
    },
  };
}

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) notFound();

  return <TourDetailClient tour={tour} />;
}
