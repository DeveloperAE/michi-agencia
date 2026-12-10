import type { Metadata } from "next";
import { Suspense } from "react";

import { PageScreen } from "@/components/page-screen/page-screen";
import { getHomePage, metadataFromPage } from "@/sanity/lib/pages";

export async function generateMetadata(): Promise<Metadata> {
  return metadataFromPage(await getHomePage());
}

export default function HomePage() {
  return (
    <main>
      <Suspense fallback={null}>
        <HomeContent />
      </Suspense>
    </main>
  );
}

async function HomeContent() {
  const page = await getHomePage();

  return (
    <PageScreen
      page={page}
      emptyLabel="La página de inicio todavía no tiene bloques publicados. En Studio, abre Inicio, agrega un Hero y pulsa Publish."
    />
  );
}
