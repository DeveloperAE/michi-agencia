import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageScreen } from "@/components/page-screen/page-screen";
import { getPageBySlug, metadataFromPage } from "@/sanity/lib/pages";

const reservedSlugs = new Set(["studio", "servicios", "api"]);

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (reservedSlugs.has(slug)) return { title: "Página no encontrada" };
  return metadataFromPage(await getPageBySlug(slug));
}

export default async function SlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (reservedSlugs.has(slug)) notFound();

  const page = await getPageBySlug(slug);
  if (!page) notFound();

  return (
    <main>
      <PageScreen page={page} />
    </main>
  );
}
