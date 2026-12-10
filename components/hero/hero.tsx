import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";
import Image from "next/image";

import { hasEnlace, SiteLink } from "@/components/site-link";
import { urlFor } from "@/sanity/lib/image";
import type { HeroBlock, HeroTarjeta } from "@/sanity/lib/types";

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
  if (typeof value === "string") return value.trim().length > 0;
  return value.some((block) =>
    block.children?.some(
      (child) =>
        "text" in child &&
        typeof child.text === "string" &&
        child.text.trim().length > 0,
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

function CheckIcon() {
  return (
    <svg className={styles.checkIcon} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="8" fill="currentColor" />
      <path
        d="M4.6 8.2 6.8 10.4 11.4 5.6"
        fill="none"
        stroke="#fff"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CapasIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 4.2 3.8 8.5 12 12.8l8.2-4.3L12 4.2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M3.8 12.2 12 16.5l8.2-4.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.8 15.8 12 20.1l8.2-4.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RayoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M13.2 3.5 6.4 13.2h5l-1.1 7.3 7.4-10.4h-5l.5-6.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TarjetaIcon({ icono }: { icono?: string | null }) {
  if (icono === "rayo") return <RayoIcon />;
  return <CapasIcon />;
}

function FloatingCard({
  tarjeta,
  position,
}: {
  tarjeta: HeroTarjeta;
  position: "top" | "bottom";
}) {
  if (!tarjeta.titulo || !tarjeta.texto) return null;

  return (
    <div
      className={`${styles.card} ${position === "top" ? styles.cardTop : styles.cardBottom}`}
    >
      <span className={styles.cardIcon}>
        <TarjetaIcon icono={tarjeta.icono} />
      </span>
      <div className={styles.cardCopy}>
        <p className={styles.cardTitle}>{tarjeta.titulo}</p>
        <p className={styles.cardText}>{tarjeta.texto}</p>
      </div>
    </div>
  );
}

const defaultBajada =
  "Landing pages, sitios web y tiendas digitales, sistemas a medida, Meta Ads, redes sociales y branding: todo lo que tu negocio necesita para crecer, con un solo equipo.";

const defaultBeneficios = ["Cotización sin costo", "Propuesta a medida"];

const defaultTarjetas: HeroTarjeta[] = [
  {
    titulo: "6 servicios",
    texto: "Todo en un solo equipo",
    icono: "capas",
  },
  {
    titulo: "Producción con IA",
    texto: "Iteraciones rápidas",
    icono: "rayo",
  },
];

export function Hero({ block }: { block: HeroBlock }) {
  if ((block.variant ?? "split") !== "split") {
    console.warn(`Variante de hero no implementada: ${block.variant}`);
  }

  if (!hasText(block.titular)) return null;

  const imagen = block.imagen?.asset?._ref
    ? urlFor(block.imagen).width(1400).height(1200).url()
    : null;
  const boton = hasEnlace(block.boton) ? block.boton : null;
  const botonSecundario = hasEnlace(block.botonSecundario)
    ? block.botonSecundario
    : { etiqueta: "Ver servicios", url: "/servicios" };
  const beneficiosFromCms =
    block.beneficios?.filter(
      (item): item is string => Boolean(item && item.trim()),
    ) ?? [];
  const beneficios =
    beneficiosFromCms.length > 0 ? beneficiosFromCms : defaultBeneficios;
  const tarjetasFromCms =
    block.tarjetas?.filter((item) => item.titulo && item.texto) ?? [];
  const tarjetas =
    tarjetasFromCms.length > 0 ? tarjetasFromCms : defaultTarjetas;
  const bajada = hasText(block.bajada) ? block.bajada : defaultBajada;

  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          {block.antetitulo?.trim() ? (
            <p className={styles.kicker}>{block.antetitulo}</p>
          ) : null}
          <h1 className={styles.title}>
            <Titular value={block.titular} />
          </h1>
          <div className={styles.text}>
            <Bajada value={bajada} />
          </div>
          {boton || botonSecundario ? (
            <div className={styles.actions}>
              {boton ? (
                <SiteLink className={styles.button} enlace={boton} />
              ) : null}
              {botonSecundario ? (
                <SiteLink
                  className={styles.buttonSecondary}
                  enlace={botonSecundario}
                />
              ) : null}
            </div>
          ) : null}
          {beneficios.length > 0 ? (
            <ul className={styles.benefits}>
              {beneficios.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {imagen ? (
          <div className={styles.media}>
            <figure className={styles.figure}>
              <Image
                className={styles.image}
                src={imagen}
                alt={block.imagenAlt || ""}
                width={1400}
                height={1200}
                priority
              />
            </figure>
            {tarjetas[0] ? (
              <FloatingCard tarjeta={tarjetas[0]} position="top" />
            ) : null}
            {tarjetas[1] ? (
              <FloatingCard tarjeta={tarjetas[1]} position="bottom" />
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
