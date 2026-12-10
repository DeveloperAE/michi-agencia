"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";

import styles from "./cotizacion.module.scss";

type CotizacionFormProps = {
  servicios: string[];
  botonEtiqueta: string;
  notaPie: string;
  privacidad?: { etiqueta: string; url: string } | null;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

export function CotizacionForm({
  servicios,
  botonEtiqueta,
  notaPie,
  privacidad,
}: CotizacionFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/cotizacion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: data.get("nombre"),
          empresa: data.get("empresa"),
          celular: data.get("celular"),
          servicio: data.get("servicio"),
          privacidad: data.get("privacidad") === "on",
          website: data.get("website"),
        }),
      });
      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !body?.ok) {
        setStatus("error");
        setMessage(body?.message || "No pudimos enviar tu solicitud. Inténtalo de nuevo.");
        return;
      }

      form.reset();
      setStatus("success");
      setMessage("Recibimos tu solicitud. Te contactaremos por WhatsApp.");
    } catch {
      setStatus("error");
      setMessage("No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo.");
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} aria-busy={status === "submitting"}>
      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>
            Nombre <span aria-hidden="true">*</span>
          </span>
          <input
            className={styles.input}
            name="nombre"
            type="text"
            required
            autoComplete="name"
            placeholder="Ej. Jesús Verde"
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Empresa (opcional)</span>
          <input
            className={styles.input}
            name="empresa"
            type="text"
            autoComplete="organization"
            placeholder="Ej. Notaría Martínez SAC"
          />
        </label>
      </div>

      <label className={styles.field}>
        <span className={styles.label}>
          Celular / WhatsApp <span aria-hidden="true">*</span>
        </span>
        <input
          className={styles.input}
          name="celular"
          type="tel"
          required
          autoComplete="tel"
          placeholder="Ej. 999 999 999"
        />
        <span className={styles.hint}>Te contactaremos por este número.</span>
      </label>

      <label className={styles.field}>
        <span className={styles.label}>
          Servicio a consultar <span aria-hidden="true">*</span>
        </span>
        <select className={styles.select} name="servicio" required defaultValue="">
          <option value="" disabled>
            Selecciona un servicio
          </option>
          {servicios.map((servicio) => (
            <option key={servicio} value={servicio}>
              {servicio}
            </option>
          ))}
        </select>
      </label>

      <div className={styles.trap} aria-hidden="true">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className={styles.consent}>
        <input className={styles.checkbox} type="checkbox" name="privacidad" required />
        <span>
          Acepto la{" "}
          {privacidad ? (
            <Link className={styles.policy} href={privacidad.url}>
              {privacidad.etiqueta || "Política de privacidad"}
            </Link>
          ) : (
            <span className={styles.policy}>Política de privacidad</span>
          )}{" "}
          y el tratamiento de mis datos para recibir esta cotización.
        </span>
      </label>

      <button className={styles.submit} type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Enviando…" : botonEtiqueta}
        {status === "submitting" ? null : <span aria-hidden="true">→</span>}
      </button>

      <p className={styles.note}>
        <LockIcon />
        <span>{notaPie}</span>
      </p>

      {message ? (
        <p
          className={status === "success" ? styles.success : styles.error}
          role={status === "error" ? "alert" : "status"}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}

function LockIcon() {
  return (
    <svg className={styles.lockIcon} viewBox="0 0 16 16" aria-hidden="true">
      <rect
        x="3.5"
        y="7"
        width="9"
        height="7"
        rx="1.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
