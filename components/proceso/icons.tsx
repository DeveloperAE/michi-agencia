import type { ComponentType, SVGProps } from "react";

import type { ProcesoIconName } from "@/lib/proceso-icons";

type IconProps = SVGProps<SVGSVGElement>;

function EstrategiaIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="4"
        y="5"
        width="16"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path d="M4 9h16" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M8 13h4M8 16h8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ConstruccionIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8.2 8 4.8 12l3.4 4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.8 8 19.2 12l-3.4 4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LanzamientoIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 15.5c-2.2 0-3.8-1.2-4.5-3 1.2-.4 2.5-.6 4.5-.6s3.3.2 4.5.6c-.7 1.8-2.3 3-4.5 3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 16.8 8 20.2M14.8 16.8 16 20.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M12 3.8c2.8 1.4 5.2 3.8 6.2 6.8-2.2.6-4.2.9-6.2.9s-4-.3-6.2-.9c1-3 3.4-5.4 6.2-6.8Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9.2" r="1.2" fill="currentColor" />
    </svg>
  );
}

function EvolucionIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M19.2 12a7.2 7.2 0 1 1-2.1-5.1"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M19.2 5.2v4.2h-4.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const procesoIcons = {
  estrategia: EstrategiaIcon,
  construccion: ConstruccionIcon,
  lanzamiento: LanzamientoIcon,
  evolucion: EvolucionIcon,
} as const satisfies Record<ProcesoIconName, ComponentType<IconProps>>;

const DEFAULT_ICON: ProcesoIconName = "estrategia";

export function isProcesoIconName(value: string): value is ProcesoIconName {
  return value in procesoIcons;
}

export function ProcesoIcon({
  name,
  ...props
}: Omit<IconProps, "name"> & { name?: string | null }) {
  const key = name && isProcesoIconName(name) ? name : DEFAULT_ICON;
  const Icon = procesoIcons[key];
  return <Icon {...props} />;
}
