"use client";

import Image from "next/image";
import { useState } from "react";

import { urlFor } from "@/sanity/lib/image";
import type { ProcesoBlock, ProcesoPaso } from "@/sanity/lib/types";

import { defaultPasos } from "./default-items";
import { ProcesoIcon } from "./icons";
import { ProcesoIllustration } from "./illustrations";
import styles from "./proceso.module.scss";

type PasoView = {
  key: string;
  icono?: string | null;
  etiqueta: string;
  titulo: string;
  texto: string;
  badge?: string | null;
  tags: string[];
  imagenUrl: string | null;
  imagenAlt: string;
};

function toPasos(block: ProcesoBlock): PasoView[] {
  const fromCms =
    block.pasos?.filter((paso) => paso.titulo?.trim() && paso.texto?.trim()) ??
    [];
  const source = fromCms.length > 0 ? fromCms : defaultPasos;

  return source.map((paso: ProcesoPaso, index) => {
    const imagenUrl = paso.imagen?.asset?._ref
      ? urlFor(paso.imagen).width(800).height(480).url()
      : null;

    return {
      key: paso._key || `${paso.titulo}-${index}`,
      icono: paso.icono,
      etiqueta: paso.etiqueta?.trim() || `Paso ${String(index + 1).padStart(2, "0")}`,
      titulo: paso.titulo!.trim(),
      texto: paso.texto!.trim(),
      badge: paso.badge?.trim() || null,
      tags:
        paso.tags?.filter((tag): tag is string => Boolean(tag && tag.trim())) ??
        [],
      imagenUrl,
      imagenAlt: paso.imagenAlt?.trim() || paso.titulo!.trim(),
    };
  });
}

export function Proceso({ block }: { block: ProcesoBlock }) {
  const pasos = toPasos(block);
  const initial =
    typeof block.pasoActivoInicial === "number" && block.pasoActivoInicial > 0
      ? Math.min(block.pasoActivoInicial, pasos.length) - 1
      : Math.min(2, Math.max(pasos.length - 1, 0));
  const [active, setActive] = useState(initial);

  const titular =
    block.titular?.trim() || "Así hacemos nuestros productos digitales";
  const antetitulo = block.antetitulo?.trim() || "Proceso";
  const bajada =
    block.bajada?.trim() ||
    "Cuatro pasos: de la idea a un producto que sigue creciendo contigo.";
  const etiquetaTimeline = block.etiquetaTimeline?.trim() || "Siempre activo";

  if (pasos.length === 0) return null;

  return (
    <section className={styles.section} id="proceso">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.heading}>
            {antetitulo ? (
              <p className={styles.kicker}>
                <span className={styles.kickerMark} aria-hidden="true">
                  —
                </span>
                {antetitulo}
              </p>
            ) : null}
            <h2 className={styles.title}>{titular}</h2>
          </div>
          {bajada ? <p className={styles.lead}>{bajada}</p> : null}
        </header>

        <div className={styles.timeline} role="list" aria-label="Progreso del proceso">
          {pasos.map((paso, index) => {
            const state =
              index < active ? "done" : index === active ? "active" : "todo";
            const connectorState =
              index < active
                ? "done"
                : index === active
                  ? "next"
                  : "todo";

            return (
              <div key={paso.key} className={styles.timelineGroup} role="listitem">
                <button
                  type="button"
                  className={`${styles.node} ${styles[`node_${state}`]}`}
                  aria-label={paso.titulo}
                  aria-current={index === active ? "step" : undefined}
                  onClick={() => setActive(index)}
                >
                  <ProcesoIcon name={paso.icono} />
                </button>
                {index < pasos.length - 1 ? (
                  <span
                    className={`${styles.connector} ${styles[`connector_${connectorState}`]}`}
                    aria-hidden="true"
                  />
                ) : (
                  <span className={styles.timelineLabel}>
                    {etiquetaTimeline}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className={styles.grid}>
          {pasos.map((paso, index) => {
            const isActive = index === active;

            return (
              <article
                key={paso.key}
                className={`${styles.card} ${isActive ? styles.cardActive : ""}`}
                data-active={isActive || undefined}
              >
                <button
                  type="button"
                  className={styles.cardHit}
                  aria-pressed={isActive}
                  aria-label={`Seleccionar ${paso.titulo}`}
                  onClick={() => setActive(index)}
                />

                <div className={styles.visual}>
                  {paso.imagenUrl ? (
                    <Image
                      className={styles.image}
                      src={paso.imagenUrl}
                      alt={paso.imagenAlt}
                      width={800}
                      height={480}
                    />
                  ) : (
                    <ProcesoIllustration name={paso.icono} />
                  )}
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.meta}>
                    <p className={styles.step}>{paso.etiqueta}</p>
                    {paso.badge ? (
                      <span
                        className={`${styles.badge} ${
                          /continuo/i.test(paso.badge)
                            ? styles.badgeMuted
                            : styles.badgeStrong
                        }`}
                      >
                        {paso.badge}
                      </span>
                    ) : null}
                  </div>
                  <h3 className={styles.cardTitle}>{paso.titulo}</h3>
                  <p className={styles.cardText}>{paso.texto}</p>
                  {paso.tags.length > 0 ? (
                    <ul className={styles.tags}>
                      {paso.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
