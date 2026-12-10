import { Hero } from "@/components/hero/hero";
import type { HeroBlock, PageBlock } from "@/sanity/lib/types";

function isHeroBlock(block: PageBlock): block is HeroBlock {
  return block._type === "heroBlock";
}

export function BlockRenderer({ blocks }: { blocks: PageBlock[] }) {
  return blocks.map((block) => {
    if (isHeroBlock(block)) {
      return <Hero key={block._key} block={block} />;
    }

    console.warn(`Bloque no registrado: ${block._type}`);
    return null;
  });
}
