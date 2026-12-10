import { CasosExito } from "@/components/casos-exito/casos-exito";
import { Cotizacion } from "@/components/cotizacion/cotizacion";
import { Faq } from "@/components/faq/faq";
import { Hero } from "@/components/hero/hero";
import { Proceso } from "@/components/proceso/proceso";
import { Servicios } from "@/components/servicios/servicios";
import type {
  CasosExitoBlock,
  CotizacionBlock,
  FaqBlock,
  HeroBlock,
  PageBlock,
  ProcesoBlock,
  ServiciosBlock,
} from "@/sanity/lib/types";

function isHeroBlock(block: PageBlock): block is HeroBlock {
  return block._type === "heroBlock";
}

function isServiciosBlock(block: PageBlock): block is ServiciosBlock {
  return block._type === "serviciosBlock";
}

function isCasosExitoBlock(block: PageBlock): block is CasosExitoBlock {
  return block._type === "casosExitoBlock";
}

function isProcesoBlock(block: PageBlock): block is ProcesoBlock {
  return block._type === "procesoBlock";
}

function isFaqBlock(block: PageBlock): block is FaqBlock {
  return block._type === "faqBlock";
}

function isCotizacionBlock(block: PageBlock): block is CotizacionBlock {
  return block._type === "cotizacionBlock";
}

export function BlockRenderer({ blocks }: { blocks: PageBlock[] }) {
  return blocks.map((block) => {
    if (isHeroBlock(block)) {
      return <Hero key={block._key} block={block} />;
    }

    if (isServiciosBlock(block)) {
      return <Servicios key={block._key} block={block} />;
    }

    if (isCasosExitoBlock(block)) {
      return <CasosExito key={block._key} block={block} />;
    }

    if (isProcesoBlock(block)) {
      return <Proceso key={block._key} block={block} />;
    }

    if (isFaqBlock(block)) {
      return <Faq key={block._key} block={block} />;
    }

    if (isCotizacionBlock(block)) {
      return <Cotizacion key={block._key} block={block} />;
    }

    console.warn(`Bloque no registrado: ${block._type}`);
    return null;
  });
}
