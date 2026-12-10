import type { PortableTextBlock } from "@portabletext/react";

export type Enlace = {
  etiqueta?: string | null;
  url?: string | null;
};

export type SanityImage = {
  asset?: { _ref?: string };
} | null;

export type Ajustes = {
  nombre?: string | null;
  logo?: SanityImage;
  menu?: Enlace[] | null;
  telefono?: string | null;
  boton?: Enlace | null;
} | null;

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
};

export type UnknownBlock = {
  _key: string;
  _type: string;
};

export type PageBlock = HeroBlock | UnknownBlock;

export type PageDocument = {
  title?: string | null;
  slug?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  blocks?: PageBlock[] | null;
};
