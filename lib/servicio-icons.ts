/** Claves compartidas entre Studio y el frontend. Sin React. */
export const servicioIconOptions = [
  { title: "Landing / ventana", value: "landing" },
  { title: "Tienda / carrito", value: "tienda" },
  { title: "Código / sistemas", value: "sistemas" },
  { title: "Megáfono / ads", value: "ads" },
  { title: "Corazón / redes", value: "redes" },
  { title: "Pluma / branding", value: "branding" },
] as const;

export type ServicioIconName =
  (typeof servicioIconOptions)[number]["value"];
