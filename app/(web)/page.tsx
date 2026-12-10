import type { Metadata } from "next";
import { Suspense } from "react";

import { PageScreen } from "@/components/page-screen/page-screen";
import { getHomePage, metadataFromPage } from "@/sanity/lib/pages";
import type { PageBlock, PageDocument } from "@/sanity/lib/types";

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

const previewBlocks: PageBlock[] = [
  { _key: "servicios-preview", _type: "serviciosBlock" },
  { _key: "casos-preview", _type: "casosExitoBlock" },
  { _key: "proceso-preview", _type: "procesoBlock" },
  { _key: "faq-preview", _type: "faqBlock" },
  { _key: "cotizacion-preview", _type: "cotizacionBlock" },
];

function withBlockPreviews(page: PageDocument | null): PageDocument | null {
  if (!page) return page;

  const blocks =
    page.blocks?.filter((block) => block?._key && block._type) ?? [];

  if (blocks.length === 0) return page;

  const missing = previewBlocks.filter(
    (preview) => !blocks.some((block) => block._type === preview._type),
  );

  if (missing.length === 0) return page;

  return {
    ...page,
    blocks: [...blocks, ...missing],
  };
}

async function HomeContent() {
  const page = withBlockPreviews(await getHomePage());

  return (
    <PageScreen
      page={page}
      emptyLabel="La página de inicio todavía no tiene bloques publicados. En Studio, abre Inicio, agrega un Hero y pulsa Publish."
    />
  );
}
