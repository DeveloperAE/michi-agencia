import type { ProcesoIconName } from "@/lib/proceso-icons";

import styles from "./proceso.module.scss";

function EstrategiaArt() {
  return (
    <svg className={styles.art} viewBox="0 0 280 160" aria-hidden="true">
      <rect x="48" y="28" width="184" height="108" rx="14" fill="#fff" stroke="#E7DED5" />
      <rect x="48" y="28" width="184" height="28" rx="14" fill="#F3EEE8" />
      <circle cx="66" cy="42" r="4" fill="#D9CFC5" />
      <circle cx="80" cy="42" r="4" fill="#D9CFC5" />
      <rect x="72" y="74" width="88" height="10" rx="5" fill="#EDE6DE" />
      <rect x="72" y="94" width="64" height="10" rx="5" fill="#EDE6DE" />
      <rect x="72" y="114" width="52" height="22" rx="11" fill="#D6004F" />
      <path d="M148 126 168 142" stroke="#151312" strokeWidth="3" strokeLinecap="round" />
      <circle cx="172" cy="146" r="6" fill="#151312" />
    </svg>
  );
}

function ConstruccionArt() {
  return (
    <svg className={styles.art} viewBox="0 0 280 160" aria-hidden="true">
      <rect x="36" y="30" width="132" height="100" rx="12" fill="#fff" stroke="#E7DED5" />
      <rect x="50" y="48" width="70" height="8" rx="4" fill="#EDE6DE" />
      <rect x="50" y="66" width="90" height="8" rx="4" fill="#EDE6DE" />
      <rect x="50" y="84" width="54" height="8" rx="4" fill="#D6004F" />
      <rect x="50" y="102" width="74" height="8" rx="4" fill="#EDE6DE" />
      <rect x="184" y="42" width="56" height="96" rx="12" fill="#fff" stroke="#E7DED5" />
      <rect x="196" y="58" width="32" height="48" rx="6" fill="#F6F1EA" />
      <circle cx="212" cy="122" r="10" fill="#D6004F" />
      <path
        d="M207 122 210.5 125.5 218 118"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LanzamientoArt() {
  return (
    <svg className={styles.art} viewBox="0 0 280 160" aria-hidden="true">
      <rect x="42" y="34" width="196" height="100" rx="14" fill="#fff" stroke="#E7DED5" />
      <rect x="42" y="34" width="196" height="28" rx="14" fill="#F3EEE8" />
      <rect x="58" y="44" width="110" height="10" rx="5" fill="#fff" stroke="#E7DED5" />
      <text x="68" y="52" fontSize="8" fill="#8A8178" fontFamily="sans-serif">
        tudominio.com
      </text>
      <rect x="180" y="42" width="42" height="14" rx="7" fill="#D6004F" />
      <text x="188" y="52" fontSize="8" fill="#fff" fontFamily="sans-serif">
        En vivo
      </text>
      <rect x="66" y="80" width="96" height="10" rx="5" fill="#EDE6DE" />
      <rect x="66" y="100" width="72" height="10" rx="5" fill="#EDE6DE" />
    </svg>
  );
}

function EvolucionArt() {
  return (
    <svg className={styles.art} viewBox="0 0 280 160" aria-hidden="true">
      <rect x="48" y="30" width="184" height="108" rx="14" fill="#fff" stroke="#E7DED5" />
      <path
        d="M78 108V88M108 108V72M138 108V84M168 108V60M198 108V78"
        stroke="#E7DED5"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M74 96 108 78 138 88 168 58 202 70"
        stroke="#D6004F"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="202" cy="48" r="16" fill="#D6004F" />
      <path
        d="M196 48h12M202 42v12"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const illustrations = {
  estrategia: EstrategiaArt,
  construccion: ConstruccionArt,
  lanzamiento: LanzamientoArt,
  evolucion: EvolucionArt,
} as const;

export function ProcesoIllustration({
  name,
}: {
  name?: string | null;
}) {
  const key =
    name && name in illustrations
      ? (name as ProcesoIconName)
      : "estrategia";
  const Art = illustrations[key];
  return <Art />;
}
