import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";
import Image from "next/image";

import { hasEnlace, SiteLink } from "@/components/site-link";
import { urlFor } from "@/sanity/lib/image";
import type { HeroBlock } from "@/sanity/lib/types";

import styles from "./hero.module.scss";

const bajadaComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
  },
  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : undefined;
      return href ? <a href={href}>{children}</a> : <>{children}</>;
    },
  },
};

const titularComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <>{children}</>,
  },
  marks: {
    acento: ({ children }) => <span className={styles.accent}>{children}</span>,
  },
};

function hasText(value: PortableTextBlock[] | string | null | undefined) {
  if (!value) return false;
  if (typeof value === "string") return value.length > 0;
  return value.some((block) =>
    block.children?.some(
      (child) => "text" in child && typeof child.text === "string" && child.text.length > 0,
    ),
  );
}

function Titular({ value }: { value: HeroBlock["titular"] }) {
  if (!value) return null;
  if (typeof value === "string") return <>{value}</>;
  if (value.length === 0) return null;

  return <PortableText value={value} components={titularComponents} />;
}

function Bajada({ value }: { value: HeroBlock["bajada"] }) {
  if (!value) return null;
  if (typeof value === "string") return <p>{value}</p>;
  if (value.length === 0) return null;

  return <PortableText value={value} components={bajadaComponents} />;
}

export function Hero({ block }: { block: HeroBlock }) {
  if ((block.variant ?? "split") !== "split") {
    console.warn(`Variante de hero no implementada: ${block.variant}`);
  }

  if (!hasText(block.titular)) return null;

  const imagen = block.imagen?.asset?._ref
    ? urlFor(block.imagen).width(1400).height(1200).url()
    : null;
  const boton = hasEnlace(block.boton) ? block.boton : null;

  return (
    <section className={styles.hero}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          {block.antetitulo ? (
            <p className={styles.kicker}>{block.antetitulo}</p>
          ) : null}
          <h1 className={styles.title}>
            <Titular value={block.titular} />
          </h1>
          {block.bajada ? (
            <div className={styles.text}>
              <Bajada value={block.bajada} />
            </div>
          ) : null}
          {boton ? <SiteLink className={styles.button} enlace={boton} /> : null}
        </div>
        {imagen ? (
          <figure className={styles.media}>
            <Image
              className={styles.image}
              src={imagen}
              alt={block.imagenAlt || ""}
              width={1400}
              height={1200}
            />
          </figure>
        ) : null}
      </div>
    </section>
  );
}
