import Image from "next/image";
import Link from "next/link";

import { hasEnlace, SiteLink } from "@/components/site-link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { ajustesQuery } from "@/sanity/lib/queries";
import type { Ajustes, Enlace, RedSocial } from "@/sanity/lib/types";

import styles from "./footer.module.scss";

const defaultLegales: Enlace[] = [
  { etiqueta: "Política de privacidad", url: "/privacidad" },
  { etiqueta: "Términos y condiciones", url: "/terminos" },
  { etiqueta: "Política de cookies", url: "/cookies" },
  {
    etiqueta: "Términos y condiciones de contratación",
    url: "/terminos-contratacion",
  },
  { etiqueta: "Libro de reclamaciones", url: "/libro-de-reclamaciones" },
];

const defaultRedes: Array<RedSocial & { etiqueta: string; url: string }> = [
  {
    red: "instagram",
    etiqueta: "Instagram",
    url: "https://instagram.com/michi.pe",
  },
  {
    red: "whatsapp",
    etiqueta: "WhatsApp",
    url: "https://wa.me/51930619909",
  },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 3.8a8.2 8.2 0 0 0-7 12.4L4.2 20l3.9-.8A8.2 8.2 0 1 0 12 3.8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 9.4c.3-.3.6-.3.8 0l.9 1.2c.2.2.1.5 0 .7l-.4.5c.5 1 1.4 1.9 2.5 2.5l.5-.4c.2-.2.5-.2.7 0l1.2.9c.3.2.3.5 0 .8l-.6.6c-.3.3-.7.4-1.1.3-2-.5-3.8-1.9-5-3.8-1.2-1.8-1.6-3.7-.9-5 .2-.4.5-.7.9-.9l.5-.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function RedIcon({ red }: { red?: string | null }) {
  if (red === "whatsapp") return <WhatsAppIcon />;
  return <InstagramIcon />;
}

export async function Footer() {
  let ajustes: Ajustes = null;

  try {
    ajustes = await client.fetch<Ajustes>(ajustesQuery);
  } catch {
    ajustes = null;
  }

  const nombre = ajustes?.nombre || "michi.pe";
  const eslogan = ajustes?.eslogan?.trim() || "Agencia digital";
  const logo = ajustes?.logo?.asset?._ref
    ? urlFor(ajustes.logo).height(64).url()
    : null;
  const footerBoton = hasEnlace(ajustes?.footerBoton)
    ? ajustes.footerBoton
    : { etiqueta: "Agendar una llamada", url: "/#cotizacion" };
  const legalesCms = ajustes?.legales?.filter(hasEnlace) ?? [];
  const legales =
    legalesCms.length > 0 ? legalesCms : defaultLegales.filter(hasEnlace);
  const telefono = ajustes?.telefono?.trim() || "+51 930 619 909";
  const email = ajustes?.email?.trim() || "hola@michi.pe";
  const direccion = ajustes?.direccion?.trim() || "Av. Lima 1234, San Miguel";
  const ubicacion = ajustes?.ubicacion?.trim() || "Lima, Perú";
  const redesCms =
    ajustes?.redes?.filter(
      (item): item is RedSocial & { etiqueta: string; url: string } =>
        Boolean(item.etiqueta && item.url),
    ) ?? [];
  const redes = redesCms.length > 0 ? redesCms : defaultRedes;
  const telefonoHref = telefono.replace(/[^\d+]/g, "");

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link className={styles.brand} href="/">
              {logo ? (
                <Image
                  className={styles.logo}
                  src={logo}
                  alt={nombre}
                  width={180}
                  height={40}
                />
              ) : (
                <span className={styles.brandName}>{nombre}</span>
              )}
            </Link>
            <p className={styles.tagline}>{eslogan}</p>
            <SiteLink className={styles.cta} enlace={footerBoton} />
          </div>

          <div className={styles.col}>
            <h2 className={styles.heading}>Legales</h2>
            <ul className={styles.list}>
              {legales.map((item) => (
                <li key={`${item.etiqueta}-${item.url}`}>
                  <SiteLink className={styles.link} enlace={item} />
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h2 className={styles.heading}>Contacto</h2>
            <ul className={styles.list}>
              <li>
                <a className={styles.link} href={`tel:${telefonoHref}`}>
                  {telefono}
                </a>
              </li>
              <li>
                <a className={styles.link} href={`mailto:${email}`}>
                  {email}
                </a>
              </li>
              <li>
                <span className={styles.link}>{direccion}</span>
              </li>
            </ul>
          </div>

          <div className={styles.col}>
            <h2 className={styles.heading}>Redes sociales</h2>
            <ul className={styles.socials}>
              {redes.map((item) => (
                <li key={`${item.etiqueta}-${item.url}`}>
                  <a
                    className={styles.social}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className={styles.socialIcon}>
                      <RedIcon red={item.red} />
                    </span>
                    <span>{item.etiqueta}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {nombre} · {eslogan}
          </p>
          <p className={styles.place}>{ubicacion}</p>
        </div>
      </div>
    </footer>
  );
}
