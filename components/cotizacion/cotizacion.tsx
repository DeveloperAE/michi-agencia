import { hasEnlace } from "@/components/site-link";
import type { CotizacionBlock } from "@/sanity/lib/types";

import styles from "./cotizacion.module.scss";
import { defaultServiciosOpciones } from "./defaults";
import { CotizacionForm } from "./form";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7.1 3.6h2c.5 0 .9.3 1 .8l.6 2.3a1 1 0 0 1-.3 1l-1.3 1a12.2 12.2 0 0 0 5.9 5.9l1-1.3a1 1 0 0 1 1-.3l2.3.6c.5.1.8.5.8 1v2a1.2 1.2 0 0 1-1.1 1.2A16.4 16.4 0 0 1 5.9 4.7a1.2 1.2 0 0 1 1.2-1.1Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="13"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="m5 8 7 5 7-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function Cotizacion({ block }: { block: CotizacionBlock }) {
  const antetitulo = block.antetitulo?.trim() || "Hablemos";
  const titular = block.titular?.trim() || "¿Listo para dar el salto?";
  const bajada =
    block.bajada?.trim() ||
    "El crecimiento de tu negocio está a un clic de distancia. Cuéntanos qué necesitas y armamos una propuesta pensada para tu marca.";
  const telefono = block.telefono?.trim() || "+51 930 619 909";
  const email = block.email?.trim() || "hola@michi.pe";
  const direccion = block.direccion?.trim() || "Av. Lima 1234, San Miguel";
  const formTitular = block.formTitular?.trim() || "Obtén tu cotización,";
  const formTitularAcento = block.formTitularAcento?.trim() || "¡es gratis!";
  const formBajada =
    block.formBajada?.trim() ||
    "Déjanos tus datos y tus necesidades, y nos pondremos en contacto contigo para darte una propuesta a medida.";
  const servicios =
    block.serviciosOpciones?.filter(
      (item): item is string => Boolean(item && item.trim()),
    ) ?? defaultServiciosOpciones;
  const botonEtiqueta =
    block.botonEtiqueta?.trim() || "Solicitar mi cotización gratis";
  const notaPie =
    block.notaPie?.trim() || "Sin compromiso. No compartimos tus datos.";
  const privacidad = hasEnlace(block.privacidad) ? block.privacidad : null;
  const telefonoHref = telefono.replace(/[^\d+]/g, "");

  return (
    <section className={styles.section} id="cotizacion">
      <div className={styles.inner}>
        <div className={styles.card}>
          <aside className={styles.info}>
            <div className={styles.infoCopy}>
              <p className={styles.kicker}>
                <span className={styles.kickerMark} aria-hidden="true">
                  —
                </span>
                {antetitulo}
              </p>
              <h2 className={styles.title}>{titular}</h2>
              <p className={styles.lead}>{bajada}</p>
            </div>

            <ul className={styles.contacts}>
              <li>
                <span className={styles.contactIcon}>
                  <PhoneIcon />
                </span>
                <a href={`tel:${telefonoHref}`}>{telefono}</a>
              </li>
              <li>
                <span className={styles.contactIcon}>
                  <MailIcon />
                </span>
                <a href={`mailto:${email}`}>{email}</a>
              </li>
              <li>
                <span className={styles.contactIcon}>
                  <PinIcon />
                </span>
                <span>{direccion}</span>
              </li>
            </ul>
          </aside>

          <div className={styles.panel}>
            <header className={styles.formHeader}>
              <h3 className={styles.formTitle}>
                {formTitular}{" "}
                <span className={styles.accent}>{formTitularAcento}</span>
              </h3>
              <p className={styles.formLead}>{formBajada}</p>
            </header>

            <CotizacionForm
              servicios={servicios}
              botonEtiqueta={botonEtiqueta}
              notaPie={notaPie}
              privacidad={privacidad}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
