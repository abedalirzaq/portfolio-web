import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SPECIALTIES } from "@/data/portfolio";
import { SpecialtyDetailClient } from "./SpecialtyDetailClient";

export function generateStaticParams() {
  return SPECIALTIES.map((s) => ({ slug: s.slug }));
}

async function SpecialtyDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const specialty = SPECIALTIES.find((s) => s.slug === slug);

  if (!specialty) {
    notFound();
  }

  return <SpecialtyDetailClient specialty={specialty} />;
}

export default function SpecialtyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="container section">Loading...</div>}>
      <SpecialtyDetailLoader params={params} />
    </Suspense>
  );
}
