import type { FaqItem } from "@/sanity/lib/types";

/** Solo 2 de prueba; el resto se carga desde Studio. */
export const defaultPreguntas: FaqItem[] = [
  {
    pregunta: "¿Qué servicios ofrece Agencia Michi?",
    respuesta:
      "Ofrecemos seis servicios: landing pages, sitios web y tiendas digitales, sistemas y webs a medida, campañas de Meta Ads, manejo de redes sociales y branding con manual de marca. Puedes contratarlos por separado o combinarlos según lo que necesite tu negocio.",
  },
  {
    pregunta: "¿Ofrecen solo diseño, o también desarrollo?",
    respuesta:
      "Hacemos ambos. Diseñamos la experiencia (UX) y la interfaz (UI), y una vez que apruebas el prototipo lo desarrollamos: desde landing pages y tiendas autogestionables hasta sistemas a medida integrados con tus APIs, CRM y pasarelas de pago.",
  },
];
