import type { PortableTextBlock } from "@portabletext/react";

import type { ProcesoIconName } from "@/lib/proceso-icons";
import type { ServicioIconName } from "@/lib/servicio-icons";

export type Enlace = {
  etiqueta?: string | null;
  url?: string | null;
};

export type SanityImage = {
  asset?: { _ref?: string };
} | null;

export type RedSocial = {
  _key?: string;
  red?: "instagram" | "whatsapp" | "facebook" | "linkedin" | "otra" | string | null;
  etiqueta?: string | null;
  url?: string | null;
};

export type Ajustes = {
  nombre?: string | null;
  logo?: SanityImage;
  eslogan?: string | null;
  menu?: Enlace[] | null;
  telefono?: string | null;
  email?: string | null;
  direccion?: string | null;
  boton?: Enlace | null;
  footerBoton?: Enlace | null;
  legales?: Enlace[] | null;
  redes?: RedSocial[] | null;
  ubicacion?: string | null;
} | null;

export type HeroTarjeta = {
  _key?: string;
  titulo?: string | null;
  texto?: string | null;
  icono?: "capas" | "rayo" | string | null;
};

export type HeroBlock = {
  _key: string;
  _type: "heroBlock";
  variant?: "split" | string | null;
  antetitulo?: string | null;
  titular?: PortableTextBlock[] | string | null;
  bajada?: PortableTextBlock[] | string | null;
  imagen?: SanityImage;
  imagenAlt?: string | null;
  boton?: Enlace | null;
  botonSecundario?: Enlace | null;
  beneficios?: (string | null)[] | null;
  tarjetas?: HeroTarjeta[] | null;
};

export type ServicioIcono = ServicioIconName;

export type ServicioItem = {
  _key?: string;
  icono?: ServicioIconName | string | null;
  titulo?: string | null;
  texto?: string | null;
  enlace?: Enlace | null;
};

export type ServiciosBlock = {
  _key: string;
  _type: "serviciosBlock";
  antetitulo?: string | null;
  titular?: string | null;
  bajada?: string | null;
  items?: ServicioItem[] | null;
};

export type CasoItem = {
  _key?: string;
  cliente?: string | null;
  texto?: string | null;
  imagen?: SanityImage;
  imagenAlt?: string | null;
  servicios?: (string | null)[] | null;
};

export type CasosExitoBlock = {
  _key: string;
  _type: "casosExitoBlock";
  antetitulo?: string | null;
  titular?: string | null;
  casos?: CasoItem[] | null;
};

export type ProcesoPaso = {
  _key?: string;
  icono?: ProcesoIconName | string | null;
  etiqueta?: string | null;
  titulo?: string | null;
  texto?: string | null;
  badge?: string | null;
  tags?: (string | null)[] | null;
  imagen?: SanityImage;
  imagenAlt?: string | null;
};

export type ProcesoBlock = {
  _key: string;
  _type: "procesoBlock";
  antetitulo?: string | null;
  titular?: string | null;
  bajada?: string | null;
  pasoActivoInicial?: number | null;
  etiquetaTimeline?: string | null;
  pasos?: ProcesoPaso[] | null;
};

export type FaqItem = {
  _key?: string;
  pregunta?: string | null;
  respuesta?: string | null;
};

export type FaqBlock = {
  _key: string;
  _type: "faqBlock";
  antetitulo?: string | null;
  titular?: string | null;
  bajada?: string | null;
  boton?: Enlace | null;
  preguntas?: FaqItem[] | null;
};

export type CotizacionBlock = {
  _key: string;
  _type: "cotizacionBlock";
  antetitulo?: string | null;
  titular?: string | null;
  bajada?: string | null;
  telefono?: string | null;
  email?: string | null;
  direccion?: string | null;
  formTitular?: string | null;
  formTitularAcento?: string | null;
  formBajada?: string | null;
  serviciosOpciones?: (string | null)[] | null;
  privacidad?: Enlace | null;
  botonEtiqueta?: string | null;
  notaPie?: string | null;
};

export type UnknownBlock = {
  _key: string;
  _type: string;
};

export type PageBlock =
  | HeroBlock
  | ServiciosBlock
  | CasosExitoBlock
  | ProcesoBlock
  | FaqBlock
  | CotizacionBlock
  | UnknownBlock;

export type PageDocument = {
  title?: string | null;
  slug?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  blocks?: PageBlock[] | null;
};
