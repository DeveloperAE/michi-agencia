import Image from "next/image";
import Link from "next/link";

import { hasEnlace, SiteLink } from "@/components/site-link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { ajustesQuery } from "@/sanity/lib/queries";
import type { Ajustes } from "@/sanity/lib/types";

import styles from "./header.module.scss";

const telefonoVisible = "+51 930 619 909";

function PhoneIcon() {
  return (
    <svg className={styles.phoneIcon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7.1 3.6h2c.5 0 .9.3 1 .8l.6 2.3a1 1 0 0 1-.3 1l-1.3 1a12.2 12.2 0 0 0 5.9 5.9l1-1.3a1 1 0 0 1 1-.3l2.3.6c.5.1.8.5.8 1v2a1.2 1.2 0 0 1-1.1 1.2A16.4 16.4 0 0 1 5.9 4.7a1.2 1.2 0 0 1 1.2-1.1Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export async function Header() {
  let ajustes: Ajustes = null;

  try {
    ajustes = await client.fetch<Ajustes>(ajustesQuery);
  } catch {
    ajustes = null;
  }

  const nombre = ajustes?.nombre || "Michi agencia";
  const logo = ajustes?.logo?.asset?._ref
    ? urlFor(ajustes.logo).height(56).url()
    : null;
  let menu = ajustes?.menu?.filter(hasEnlace) ?? [];
  let boton = hasEnlace(ajustes?.boton) ? ajustes.boton : null;

  const esCotizar = (item: { etiqueta: string }) =>
    /cotizar/i.test(item.etiqueta);

  if (!boton) {
    const cotizarIndex = menu.findIndex(esCotizar);

    if (cotizarIndex >= 0) {
      boton = menu[cotizarIndex];
      menu = menu.filter((_, index) => index !== cotizarIndex);
    }
  } else {
    menu = menu.filter((item) => !esCotizar(item));
  }
  const telefono =
    ajustes?.telefono == null ? telefonoVisible : ajustes.telefono.trim();
  const telefonoHref = telefono.replace(/[^\d+]/g, "");

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/">
          {logo ? (
            <Image
              className={styles.logo}
              src={logo}
              alt={nombre}
              width={328}
              height={68}
            />
          ) : (
            nombre
          )}
        </Link>
        <nav className={styles.nav} aria-label="Principal">
          {menu.length > 0 ? (
            <ul className={styles.menu}>
              {menu.map((item) => (
                <li key={`${item.etiqueta}-${item.url}`}>
                  <SiteLink className={styles.link} enlace={item} />
                </li>
              ))}
            </ul>
          ) : null}
          {telefono || boton ? (
            <div className={styles.actions}>
              {telefono && telefonoHref ? (
                <a className={styles.phone} href={`tel:${telefonoHref}`}>
                  <PhoneIcon />
                  <span>{telefono}</span>
                </a>
              ) : null}
              {boton ? (
                <SiteLink className={styles.button} enlace={boton} />
              ) : null}
            </div>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
