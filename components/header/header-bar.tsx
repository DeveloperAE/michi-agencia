"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

import { SiteLink } from "@/components/site-link";
import { ServicioIcon } from "@/components/servicios/icons";
import type { RedSocial } from "@/sanity/lib/types";
import type { ServicioIconName } from "@/lib/servicio-icons";

import styles from "./header.module.scss";

export type HeaderServicioLink = {
  titulo: string;
  url: string;
  icono?: ServicioIconName | string | null;
};

export type HeaderBarProps = {
  nombre: string;
  logo: string | null;
  menu: Array<{ etiqueta: string; url: string }>;
  boton: { etiqueta: string; url: string } | null;
  telefono: string;
  telefonoHref: string;
  email: string;
  whatsappUrl: string;
  redes: Array<RedSocial & { etiqueta: string; url: string }>;
  servicios: HeaderServicioLink[];
};

const mobileDefaults: Array<{
  etiqueta: string;
  url: string;
  servicios?: boolean;
}> = [
  { etiqueta: "Inicio", url: "/" },
  { etiqueta: "Servicios", url: "/#servicios", servicios: true },
  { etiqueta: "Casos de éxito", url: "/#casos-de-exito" },
  { etiqueta: "Nosotros", url: "/nosotros" },
  { etiqueta: "Contacto", url: "/#cotizacion" },
];

function normalizeLabel(value: string) {
  return value.trim().toLowerCase();
}

function isServiciosLabel(value: string) {
  return /servicios/i.test(value);
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 12h12.5M13 6.5 18.5 12 13 17.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6.5 9.5 12 15l5.5-5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 7.5h14M5 12h14M5 16.5h14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 7l10 10M17 7 7 17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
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
        d="m4.5 7.5 7.5 6 7.5-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 3.8a8.2 8.2 0 0 0-7 12.4L4.2 20l3.9-.8A8.2 8.2 0 1 0 12 3.8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function isActivePath(pathname: string, url: string) {
  if (url === "/") return pathname === "/";
  const pathOnly = url.split("#")[0] || "/";
  if (pathOnly === "/") return false;
  return pathname === pathOnly || pathname.startsWith(`${pathOnly}/`);
}

function buildMobileMenu(menu: Array<{ etiqueta: string; url: string }>) {
  return mobileDefaults.map((item) => {
    const fromCms = menu.find((entry) => {
      if (item.servicios) return isServiciosLabel(entry.etiqueta);
      return normalizeLabel(entry.etiqueta) === normalizeLabel(item.etiqueta);
    });

    return {
      ...item,
      url: fromCms?.url ?? item.url,
    };
  });
}

export function HeaderBar({
  nombre,
  logo,
  menu,
  boton,
  telefono,
  telefonoHref,
  email,
  whatsappUrl,
  redes,
  servicios,
}: HeaderBarProps) {
  const pathname = usePathname() || "/";
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [serviciosOpen, setServiciosOpen] = useState(false);
  const mobileMenu = buildMobileMenu(menu);
  const cotizar = boton ?? { etiqueta: "Cotizar gratis", url: "/#cotizacion" };
  const socials =
    redes.length > 0
      ? redes
      : ([
          {
            red: "instagram",
            etiqueta: "Instagram",
            url: "https://instagram.com/michi.pe",
          },
          {
            red: "whatsapp",
            etiqueta: "WhatsApp",
            url: whatsappUrl,
          },
        ] satisfies Array<RedSocial & { etiqueta: string; url: string }>);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia("(min-width: 1201px)").matches) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const close = () => setOpen(false);

  const brand = (
    <Link className={styles.brand} href="/" onClick={close}>
      {logo ? (
        <Image
          className={styles.logo}
          src={logo}
          alt={nombre}
          width={328}
          height={68}
          priority
        />
      ) : (
        nombre
      )}
    </Link>
  );

  return (
    <>
      {open ? <div className={styles.spacer} aria-hidden="true" /> : null}
      <header
        className={`${styles.header}${open ? ` ${styles.headerOpen}` : ""}`}
      >
      <div className={styles.inner}>
        {brand}

        <nav className={styles.navDesktop} aria-label="Principal">
          {menu.length > 0 ? (
            <ul className={styles.menu}>
              {menu.map((item) => (
                <li key={`${item.etiqueta}-${item.url}`}>
                  <SiteLink className={styles.link} enlace={item} />
                </li>
              ))}
            </ul>
          ) : null}
          {telefono || cotizar ? (
            <div className={styles.actions}>
              {telefono && telefonoHref ? (
                <a className={styles.phone} href={`tel:${telefonoHref}`}>
                  <PhoneIcon className={styles.phoneIcon} />
                  <span>{telefono}</span>
                </a>
              ) : null}
              {cotizar ? (
                <SiteLink className={styles.button} enlace={cotizar} />
              ) : null}
            </div>
          ) : null}
        </nav>

        <div className={styles.navMobile}>
          {!open ? (
            <SiteLink
              className={`${styles.button} ${styles.buttonCompact}`}
              enlace={{ etiqueta: "Cotizar", url: cotizar.url }}
            />
          ) : null}
          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div
        id={panelId}
        className={`${styles.panel}${open ? ` ${styles.panelOpen}` : ""}`}
        hidden={!open}
      >
        <div className={styles.panelInner}>
          <nav className={styles.panelNav} aria-label="Menú móvil">
            <ul className={styles.panelList}>
              {mobileMenu.map((item) => {
                const active = isActivePath(pathname, item.url);

                if (item.servicios) {
                  return (
                    <li key={item.etiqueta} className={styles.panelItem}>
                      <button
                        type="button"
                        className={`${styles.panelLink} ${styles.panelAccordionBtn}${
                          serviciosOpen ? ` ${styles.panelLinkOpen}` : ""
                        }`}
                        aria-expanded={serviciosOpen}
                        onClick={() => setServiciosOpen((value) => !value)}
                      >
                        <span>{item.etiqueta}</span>
                        <span className={styles.panelChevron}>
                          <ChevronIcon />
                        </span>
                      </button>
                      <div
                        className={`${styles.panelCollapse}${
                          serviciosOpen ? ` ${styles.panelCollapseOpen}` : ""
                        }`}
                        inert={serviciosOpen ? undefined : true}
                        aria-hidden={!serviciosOpen}
                      >
                        <div className={styles.panelCollapseInner}>
                          <ul className={styles.servicioList}>
                            {servicios.map((servicio) => (
                              <li key={servicio.url}>
                                <Link
                                  className={styles.servicioLink}
                                  href={servicio.url}
                                  onClick={close}
                                >
                                  <span className={styles.servicioIcon}>
                                    <ServicioIcon name={servicio.icono} />
                                  </span>
                                  <span>{servicio.titulo}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <Link
                            className={styles.serviciosAll}
                            href={item.url}
                            onClick={close}
                          >
                            <span>Ver todos los servicios</span>
                            <ArrowIcon />
                          </Link>
                        </div>
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={item.etiqueta} className={styles.panelItem}>
                    <Link
                      className={`${styles.panelLink}${
                        active ? ` ${styles.panelLinkActive}` : ""
                      }`}
                      href={item.url}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                    >
                      {active ? <span className={styles.activeDot} /> : null}
                      <span>{item.etiqueta}</span>
                      <span className={styles.panelArrow}>
                        <ArrowIcon />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.panelFooter}>
            <div className={styles.panelCtas}>
              <Link
                className={styles.panelPrimary}
                href={cotizar.url}
                onClick={close}
              >
                <span>Pide tu cotización gratis</span>
                <ArrowIcon />
              </Link>
              <a
                className={styles.panelSecondary}
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={close}
              >
                Escríbenos por WhatsApp
              </a>
            </div>

            <div className={styles.panelMeta}>
              <div className={styles.panelContacts}>
                {telefono && telefonoHref ? (
                  <a className={styles.panelContact} href={`tel:${telefonoHref}`}>
                    <PhoneIcon />
                    <span>{telefono}</span>
                  </a>
                ) : null}
                {email ? (
                  <a className={styles.panelContact} href={`mailto:${email}`}>
                    <MailIcon />
                    <span>{email}</span>
                  </a>
                ) : null}
              </div>
              <div className={styles.panelSocials}>
                {socials.map((item) => (
                  <a
                    key={`${item.etiqueta}-${item.url}`}
                    className={styles.panelSocial}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.etiqueta}
                    onClick={close}
                  >
                    {item.red === "instagram" ? (
                      <InstagramIcon />
                    ) : (
                      <ChatIcon />
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      </header>
    </>
  );
}
