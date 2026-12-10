import type { CasoItem } from "@/sanity/lib/types";

/** Contenido de respaldo mientras Studio no tenga casos publicados. */
export const defaultCasos: CasoItem[] = [
  {
    cliente: "Olva Courier",
    texto:
      "Landing pages orientadas a conversión, adaptadas especialmente a las necesidades técnicas y comerciales del cliente.",
    servicios: [
      "Landing pages orientadas a conversión",
      "Herramienta de seguimiento universal",
      "Cotizadores y formularios de leads",
      "Integración con CRM",
      "Integración con APIs del ecosistema de negocio",
    ],
  },
  {
    cliente: "Marca ejemplo",
    texto:
      "Sitio web y campaña digital alineados a objetivos de captación y posicionamiento de marca.",
    servicios: [
      "Sitio web corporativo",
      "Branding y sistema visual",
      "Meta Ads",
      "Medición y reporting",
    ],
  },
  {
    cliente: "Retail digital",
    texto:
      "Tienda online con foco en conversión, performance y operación del día a día del negocio.",
    servicios: [
      "Tienda digital",
      "Integración con pagos",
      "Automatizaciones",
      "Soporte continuo",
    ],
  },
];
