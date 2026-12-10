import { BlockRenderer } from "@/components/blocks/block-renderer";
import type { PageDocument } from "@/sanity/lib/types";

import styles from "./page-screen.module.scss";

export function PageScreen({
  page,
  emptyLabel,
}: {
  page: PageDocument | null;
  emptyLabel?: string;
}) {
  const blocks = page?.blocks?.filter((block) => block?._key && block._type) ?? [];

  if (!page || blocks.length === 0) {
    if (!emptyLabel) return null;
    return <p className={styles.empty}>{emptyLabel}</p>;
  }

  return <BlockRenderer blocks={blocks} />;
}
