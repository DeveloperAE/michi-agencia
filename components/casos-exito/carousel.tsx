"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";

import styles from "./casos-exito.module.scss";

export type CasoSlide = {
  key: string;
  cliente: string;
  texto: string;
  imagenUrl: string | null;
  imagenAlt: string;
  servicios: string[];
};

function CheckIcon() {
  return (
    <svg className={styles.checkIcon} viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M3.2 8.2 6.4 11.4 12.8 4.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={direction === "prev" ? "M14.5 6.5 9 12l5.5 5.5" : "M9.5 6.5 15 12l-5.5 5.5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CasosCarousel({ slides }: { slides: CasoSlide[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const total = slides.length;

  const syncIndex = useEffectEvent(() => {
    const track = trackRef.current;
    if (!track || total === 0) return;

    const width = track.clientWidth;
    if (width <= 0) return;

    const next = Math.round(track.scrollLeft / width);
    setIndex(Math.min(Math.max(next, 0), total - 1));
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => syncIndex();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [total]);

  const goTo = useCallback(
    (nextIndex: number) => {
      const track = trackRef.current;
      if (!track || total === 0) return;

      const clamped = ((nextIndex % total) + total) % total;
      track.scrollTo({
        left: clamped * track.clientWidth,
        behavior: "smooth",
      });
      setIndex(clamped);
    },
    [total],
  );

  if (total === 0) return null;

  return (
    <div className={styles.carousel}>
      <div
        ref={trackRef}
        className={styles.track}
        tabIndex={0}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Casos de éxito"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(index - 1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(index + 1);
          }
        }}
      >
        {slides.map((slide, slideIndex) => (
          <article
            key={slide.key}
            className={styles.slide}
            aria-label={`${slideIndex + 1} de ${total}`}
            aria-hidden={slideIndex !== index}
          >
            <div className={styles.media}>
              <div className={styles.mediaFrame}>
                {slide.imagenUrl ? (
                  <Image
                    className={styles.image}
                    src={slide.imagenUrl}
                    alt={slide.imagenAlt}
                    width={1200}
                    height={900}
                    sizes="(max-width: 1200px) 100vw, 50vw"
                  />
                ) : (
                  <div className={styles.imageFallback} aria-hidden="true" />
                )}
              </div>
            </div>

            <div className={styles.copy}>
              <p className={styles.clientKicker}>Cliente</p>
              <h3 className={styles.clientName}>{slide.cliente}</h3>
              <p className={styles.clientText}>{slide.texto}</p>

              {slide.servicios.length > 0 ? (
                <>
                  <p className={styles.servicesLabel}>Servicios realizados</p>
                  <ul className={styles.services}>
                    {slide.servicios.map((servicio) => (
                      <li key={servicio}>
                        <CheckIcon />
                        <span>{servicio}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      {total > 1 ? (
        <div className={styles.controls}>
          <div className={styles.dots} role="tablist" aria-label="Diapositivas">
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.key}
                type="button"
                role="tab"
                className={`${styles.dot} ${slideIndex === index ? styles.dotActive : ""}`}
                aria-label={`Ir al caso ${slideIndex + 1}`}
                aria-selected={slideIndex === index}
                onClick={() => goTo(slideIndex)}
              />
            ))}
          </div>

          <div className={styles.arrows}>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Caso anterior"
              onClick={() => goTo(index - 1)}
            >
              <ArrowIcon direction="prev" />
            </button>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Caso siguiente"
              onClick={() => goTo(index + 1)}
            >
              <ArrowIcon direction="next" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
