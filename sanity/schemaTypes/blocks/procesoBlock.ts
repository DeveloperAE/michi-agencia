import { defineArrayMember, defineField, defineType } from "sanity";

import { procesoIconOptions } from "@/lib/proceso-icons";

export const procesoBlock = defineType({
  name: "procesoBlock",
  title: "Proceso",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
    }),
    defineField({
      name: "antetitulo",
      title: "Antetítulo",
      type: "string",
      initialValue: "Proceso",
    }),
    defineField({
      name: "titular",
      title: "Titular",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "bajada",
      title: "Bajada",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "pasoActivoInicial",
      title: "Paso activo inicial",
      type: "number",
      description: "Índice empezando en 1. Ejemplo: 3 marca el tercer paso.",
      initialValue: 3,
      validation: (rule) => rule.min(1).max(4).integer(),
    }),
    defineField({
      name: "etiquetaTimeline",
      title: "Etiqueta final del timeline",
      type: "string",
      initialValue: "Siempre activo",
    }),
    defineField({
      name: "pasos",
      title: "Pasos",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "procesoPaso",
          fields: [
            defineField({
              name: "icono",
              title: "Icono del timeline",
              type: "string",
              initialValue: "estrategia",
              options: {
                list: [...procesoIconOptions],
                layout: "dropdown",
              },
            }),
            defineField({
              name: "etiqueta",
              title: "Etiqueta",
              type: "string",
              description: "Ejemplo: Paso 01",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "titulo",
              title: "Título",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "texto",
              title: "Descripción",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "badge",
              title: "Badge",
              type: "string",
              description: "Opcional. Ejemplo: Hito - Fin del desarrollo",
            }),
            defineField({
              name: "tags",
              title: "Tags",
              type: "array",
              of: [{ type: "string" }],
              validation: (rule) => rule.max(4),
            }),
            defineField({
              name: "imagen",
              title: "Ilustración",
              type: "image",
              options: { hotspot: true },
            }),
            defineField({
              name: "imagenAlt",
              title: "Texto alternativo",
              type: "string",
            }),
          ],
          preview: {
            select: { title: "titulo", subtitle: "etiqueta" },
          },
        }),
      ],
      validation: (rule) => rule.max(4),
    }),
  ],
  preview: {
    select: { title: "titular", subtitle: "antetitulo" },
    prepare({ title, subtitle }) {
      return {
        title: title || "Proceso",
        subtitle: subtitle || "Pasos del proceso",
      };
    },
  },
});
