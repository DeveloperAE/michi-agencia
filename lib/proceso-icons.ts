/** Claves compartidas entre Studio y el frontend. Sin React. */
export const procesoIconOptions = [
  { title: "Estrategia / layout", value: "estrategia" },
  { title: "Construcción / código", value: "construccion" },
  { title: "Lanzamiento / cohete", value: "lanzamiento" },
  { title: "Evolución / ciclo", value: "evolucion" },
] as const;

export type ProcesoIconName =
  (typeof procesoIconOptions)[number]["value"];
