import type { ServicioItem } from "@/sanity/lib/types";

/** Contenido de respaldo mientras Studio no tenga items publicados. */
export const defaultServicioItems: ServicioItem[] = [
  {
    icono: "landing",
    titulo: "Landing pages",
    texto: "Optimiza tus conversiones con landing pages de alto impacto.",
    enlace: { etiqueta: "Ver más", url: "/servicios/landing-pages" },
  },
  {
    icono: "tienda",
    titulo: "Sitio web o tienda digital",
    texto:
      "Crea una web corporativa y conviértela en un canal de ventas automatizado.",
    enlace: { etiqueta: "Ver más", url: "/servicios/sitio-web-tienda" },
  },
  {
    icono: "sistemas",
    titulo: "Sistemas y webs a medida",
    texto:
      "Desarrollo de software y automatizaciones específicas para tu negocio.",
    enlace: { etiqueta: "Ver más", url: "/servicios/sistemas-a-medida" },
  },
  {
    icono: "ads",
    titulo: "Meta Ads",
    texto:
      "Potencia tu alcance en Facebook e Instagram. Segmentación avanzada para conversiones reales.",
    enlace: { etiqueta: "Ver más", url: "/servicios/meta-ads" },
  },
  {
    icono: "redes",
    titulo: "Manejo de redes sociales",
    texto:
      "Contenido estratégico y visualmente impactante. Stories, reels y posts que conectan con tu audiencia.",
    enlace: { etiqueta: "Ver más", url: "/servicios/redes-sociales" },
  },
  {
    icono: "branding",
    titulo: "Branding y manual de marca",
    texto:
      "Define tu identidad. Creación de logotipo, paleta de colores y manual de marca profesional.",
    enlace: { etiqueta: "Ver más", url: "/servicios/branding" },
  },
];
