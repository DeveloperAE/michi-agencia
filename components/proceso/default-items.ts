import type { ProcesoPaso } from "@/sanity/lib/types";

export const defaultPasos: ProcesoPaso[] = [
  {
    icono: "estrategia",
    etiqueta: "Paso 01",
    titulo: "Estrategia y diseño",
    texto: "Definimos objetivos, recorrido del usuario y prototipo.",
    tags: ["Objetivos comerciales", "Prototipo interactivo"],
  },
  {
    icono: "construccion",
    etiqueta: "Paso 02",
    titulo: "Construcción y pruebas",
    texto: "Desarrollo, control de calidad y adaptación a celular y escritorio.",
    tags: ["Control de calidad", "Celular y escritorio"],
  },
  {
    icono: "lanzamiento",
    etiqueta: "Paso 03",
    titulo: "Lanzamiento y entrega",
    texto: "Publicamos en tu dominio, 100% funcional.",
    badge: "Hito - Fin del desarrollo",
    tags: ["Tu dominio", "100% funcional"],
  },
  {
    icono: "evolucion",
    etiqueta: "Paso 04",
    titulo: "Evolución y soporte",
    texto: "Mejoras, seguridad y nuevas funciones.",
    badge: "Continuo",
    tags: ["Seguridad", "Nuevas funciones"],
  },
];
