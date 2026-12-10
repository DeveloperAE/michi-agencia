"use client";

import { useId, useState } from "react";

import { hasEnlace, SiteLink } from "@/components/site-link";
import type { FaqBlock, FaqItem } from "@/sanity/lib/types";

import { defaultPreguntas } from "./default-items";
import styles from "./faq.module.scss";

function ToggleIcon({ open }: { open: boolean }) {
  return (
    <span className={styles.toggle} aria-hidden="true">
      <span className={styles.toggleBar} />
      <span
        className={`${styles.toggleBar} ${styles.toggleBarVertical} ${
          open ? styles.toggleBarHidden : ""
        }`}
      />
    </span>
  );
}

function FaqAccordion({ items }: { items: FaqItem[] }) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className={styles.list}>
      {items.map((item, index) => {
        const open = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div
            key={item._key || `${item.pregunta}-${index}`}
            className={`${styles.item} ${open ? styles.itemOpen : ""}`}
          >
            <h3 className={styles.question}>
              <button
                id={buttonId}
                type="button"
                className={styles.trigger}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? -1 : index)}
              >
                <span>{item.pregunta}</span>
                <ToggleIcon open={open} />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={styles.panel}
              aria-hidden={!open}
            >
              <div className={styles.panelInner}>
                <p className={styles.answer}>{item.respuesta}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Faq({ block }: { block: FaqBlock }) {
  const fromCms =
    block.preguntas?.filter(
      (item) => item.pregunta?.trim() && item.respuesta?.trim(),
    ) ?? [];
  const preguntas = fromCms.length > 0 ? fromCms : defaultPreguntas;

  const titular = block.titular?.trim() || "¿Tienes preguntas?";
  const antetitulo = block.antetitulo?.trim() || "Preguntas frecuentes";
  const bajada =
    block.bajada?.trim() ||
    "Si no encuentras lo que buscas, escríbenos y te respondemos personalmente.";
  const boton = hasEnlace(block.boton)
    ? block.boton
    : {
        etiqueta: "Escríbenos por WhatsApp",
        url: "https://wa.me/51930619909",
      };

  return (
    <section className={styles.section} id="faq">
      <div className={styles.inner}>
        <div className={styles.copy}>
          {antetitulo ? (
            <p className={styles.kicker}>
              <span className={styles.kickerMark} aria-hidden="true">
                —
              </span>
              {antetitulo}
            </p>
          ) : null}
          <h2 className={styles.title}>{titular}</h2>
          {bajada ? <p className={styles.lead}>{bajada}</p> : null}
          <SiteLink className={styles.button} enlace={boton} />
        </div>

        <FaqAccordion items={preguntas} />
      </div>
    </section>
  );
}
