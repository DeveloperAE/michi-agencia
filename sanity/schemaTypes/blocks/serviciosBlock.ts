import { defineArrayMember, defineField, defineType } from "sanity";

import { servicioIconOptions } from "@/lib/servicio-icons";

export const serviciosBlock = defineType({
  name: "serviciosBlock",
  title: "Servicios",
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
      initialValue: "Servicios",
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
      name: "items",
      title: "Servicios",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "servicioItem",
          fields: [
            defineField({
              name: "icono",
              title: "Icono",
              type: "string",
              initialValue: "landing",
              options: {
                list: [...servicioIconOptions],
                layout: "dropdown",
              },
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
              name: "enlace",
              title: "Enlace",
              type: "enlace",
            }),
          ],
          preview: {
            select: { title: "titulo", subtitle: "texto" },
          },
        }),
      ],
      validation: (rule) => rule.max(6),
    }),
  ],
  preview: {
    select: { title: "titular", subtitle: "antetitulo" },
    prepare({ title, subtitle }) {
      return {
        title: title || "Servicios",
        subtitle: subtitle || "Bloque de servicios",
      };
    },
  },
});
