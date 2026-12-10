import { urlFor } from "@/sanity/lib/image";
import type { CasosExitoBlock } from "@/sanity/lib/types";

import { CasosCarousel, type CasoSlide } from "./carousel";
import styles from "./casos-exito.module.scss";
import { defaultCasos } from "./default-items";

function toSlides(block: CasosExitoBlock): CasoSlide[] {
  const fromCms =
    block.casos?.filter((caso) => caso.cliente?.trim() && caso.texto?.trim()) ??
    [];
  const source = fromCms.length > 0 ? fromCms : defaultCasos;

  return source.map((caso, index) => {
    const imagenUrl = caso.imagen?.asset?._ref
      ? urlFor(caso.imagen).width(1200).height(900).url()
      : null;

    return {
      key: caso._key || `${caso.cliente}-${index}`,
      cliente: caso.cliente!.trim(),
      texto: caso.texto!.trim(),
      imagenUrl,
      imagenAlt: caso.imagenAlt?.trim() || caso.cliente!.trim(),
      servicios:
        caso.servicios?.filter(
          (item): item is string => Boolean(item && item.trim()),
        ) ?? [],
    };
  });
}

export function CasosExito({ block }: { block: CasosExitoBlock }) {
  const titular = block.titular?.trim() || "Clientes satisfechos";
  const antetitulo = block.antetitulo?.trim() || "Casos de éxito";
  const slides = toSlides(block);

  if (slides.length === 0) return null;

  return (
    <section className={styles.section} id="casos-de-exito">
      <div className={styles.inner}>
        <header className={styles.header}>
          {antetitulo ? (
            <p className={styles.kicker}>
              <span className={styles.kickerMark} aria-hidden="true">
                —
              </span>
              {antetitulo}
            </p>
          ) : null}
          <h2 className={styles.title}>{titular}</h2>
        </header>

        <CasosCarousel slides={slides} />
      </div>
    </section>
  );
}
