import type { Metadata } from "next";

import { client } from "@/sanity/lib/client";
import { homePageQuery, pageBySlugQuery } from "@/sanity/lib/queries";
import type { PageDocument } from "@/sanity/lib/types";

export function getHomePage() {
  return client.fetch<PageDocument | null>(homePageQuery);
}

export function getPageBySlug(slug: string) {
  return client.fetch<PageDocument | null>(pageBySlugQuery, { slug });
}

export function metadataFromPage(page: PageDocument | null): Metadata {
  if (!page) {
    return { title: "Michi agencia" };
  }

  return {
    title: page.seoTitle || page.title || "Michi agencia",
    description: page.seoDescription || undefined,
  };
}
