import type { ComponentType, SVGProps } from "react";

import type { ServicioIconName } from "@/lib/servicio-icons";

type IconProps = SVGProps<SVGSVGElement>;

function LandingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <rect
        x="3.5"
        y="5"
        width="17"
        height="13"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M3.5 9h17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="6.5" cy="7" r="0.7" fill="currentColor" />
      <circle cx="8.7" cy="7" r="0.7" fill="currentColor" />
    </svg>
  );
}

function TiendaIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M7 8V7a5 5 0 0 1 10 0v1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M6.2 8.5h11.6l.9 11H5.3l.9-11Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SistemasIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 26 26" fill="none" aria-hidden="true" {...props}>
      <g clipPath="url(#servicio-sistemas-clip)">
        <path
          d="M10.8332 22.75C10.8332 23.3483 10.3481 23.8334 9.74984 23.8334C9.15153 23.8334 8.6665 23.3483 8.6665 22.75C8.6665 22.1517 9.15153 21.6667 9.74984 21.6667C10.3481 21.6667 10.8332 22.1517 10.8332 22.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.7502 22.75C22.7502 23.3483 22.2651 23.8334 21.6668 23.8334C21.0685 23.8334 20.5835 23.3483 20.5835 22.75C20.5835 22.1517 21.0685 21.6667 21.6668 21.6667C22.2651 21.6667 22.7502 22.1517 22.7502 22.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M1.0835 1.08331H5.41683L8.34183 15.6C8.44312 16.0967 8.71542 16.5423 9.11131 16.859C9.5072 17.1757 10.0016 17.3435 10.5085 17.3333H21.0168C21.5237 17.3435 22.0181 17.1757 22.414 16.859C22.8099 16.5423 23.0822 16.0967 23.1835 15.6L24.9168 6.49998H6.50016"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="servicio-sistemas-clip">
          <rect width="26" height="26" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function AdsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 26 26" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3.25 11.9167L22.75 6.5V19.5L3.25 15.1667V11.9167Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5667 18.2C12.4529 18.6126 12.2589 18.9987 11.9959 19.3363C11.7329 19.6739 11.4059 19.9564 11.0337 20.1677C10.6615 20.3789 10.2513 20.5148 9.8266 20.5675C9.40188 20.6203 8.97093 20.5888 8.55836 20.475C8.1458 20.3612 7.75968 20.1672 7.42207 19.9042C7.08446 19.6412 6.80196 19.3142 6.59071 18.942C6.37946 18.5698 6.24359 18.1596 6.19085 17.7349C6.13812 17.3102 6.16955 16.8792 6.28336 16.4667"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RedesIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 25 22" fill="none" aria-hidden="true" {...props}>
      <path
        d="M21.7166 2.65704C21.1629 2.1002 20.5046 1.65832 19.7795 1.35678C19.0544 1.05525 18.2769 0.900024 17.4916 0.900024C16.7063 0.900024 15.9288 1.05525 15.2037 1.35678C14.4787 1.65832 13.8203 2.1002 13.2666 2.65704L12.1833 3.8487L11.1 2.65704C9.97942 1.5365 8.45964 0.906983 6.87495 0.906983C5.29027 0.906983 3.77049 1.5365 2.64995 2.65704C1.52941 3.77757 0.899902 5.29735 0.899902 6.88204C0.899902 8.46672 1.52941 9.9865 2.64995 11.107L3.73329 12.2987L12.1833 20.4237L20.6333 12.1904L21.7166 10.9987C22.8083 9.88492 23.4199 8.38748 23.4199 6.82787C23.4199 5.26826 22.8083 3.77082 21.7166 2.65704Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BrandingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 26 26" fill="none" aria-hidden="true" {...props}>
      <path
        d="M13 20.5833L20.5833 13L23.8333 16.25L16.25 23.8333L13 20.5833Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.4998 14.0833L17.8748 5.95829L2.1665 2.16663L5.95817 17.875L14.0832 19.5L19.4998 14.0833Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.1665 2.16663L10.3998 10.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.0833 11.9167C14.0833 13.1133 13.1133 14.0833 11.9167 14.0833C10.72 14.0833 9.75 13.1133 9.75 11.9167C9.75 10.72 10.72 9.75 11.9167 9.75C13.1133 9.75 14.0833 10.72 14.0833 11.9167Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Mapa nombre CMS → componente. Para agregar un icono: créalo arriba y regístralo aquí. */
export const servicioIcons = {
  landing: LandingIcon,
  tienda: TiendaIcon,
  sistemas: SistemasIcon,
  ads: AdsIcon,
  redes: RedesIcon,
  branding: BrandingIcon,
} as const satisfies Record<ServicioIconName, ComponentType<IconProps>>;

const DEFAULT_ICON: ServicioIconName = "landing";

export function isServicioIconName(
  value: string,
): value is ServicioIconName {
  return value in servicioIcons;
}

export function ServicioIcon({
  name,
  ...props
}: Omit<IconProps, "name"> & { name?: string | null }) {
  const key =
    name && isServicioIconName(name) ? name : DEFAULT_ICON;
  const Icon = servicioIcons[key];

  return <Icon {...props} />;
}
