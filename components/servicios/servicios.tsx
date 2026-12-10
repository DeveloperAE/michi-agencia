import { hasEnlace, SiteLink } from "@/components/site-link";
import type { ServiciosBlock, ServicioItem } from "@/sanity/lib/types";

import { defaultServicioItems } from "./default-items";
import { ServicioIcon } from "./icons";
import styles from "./servicios.module.scss";

function Card({ item }: { item: ServicioItem }) {
  if (!item.titulo || !item.texto) return null;

  const enlace = hasEnlace(item.enlace)
    ? item.enlace
    : { etiqueta: "Ver más", url: "/servicios" };

  return (
    <article className={styles.card}>
      <span className={styles.icon}>
        <ServicioIcon name={item.icono} />
      </span>
      <h3 className={styles.cardTitle}>{item.titulo}</h3>
      <p className={styles.cardText}>{item.texto}</p>
      <SiteLink className={styles.cardLink} enlace={enlace} />
    </article>
  );
}

export function Servicios({ block }: { block: ServiciosBlock }) {
  const titular = block.titular?.trim() || "Nuestros servicios";
  const antetitulo = block.antetitulo?.trim() || "Servicios";
  const bajada =
    block.bajada?.trim() ||
    "Soluciones integrales para potenciar tu presencia digital, desde tu identidad hasta tus ventas.";
  const itemsFromCms =
    block.items?.filter((item) => item.titulo && item.texto) ?? [];
  const items = itemsFromCms.length > 0 ? itemsFromCms : defaultServicioItems;

  return (
    <section className={styles.section} id="servicios">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.heading}>
            {antetitulo ? <p className={styles.kicker}>{antetitulo}</p> : null}
            <h2 className={styles.title}>{titular}</h2>
          </div>
          {bajada ? <p className={styles.lead}>{bajada}</p> : null}
        </header>

        <div className={styles.grid}>
          {items.map((item, index) => (
            <Card key={item._key || `${item.titulo}-${index}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
