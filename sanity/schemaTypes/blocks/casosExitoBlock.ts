import { defineArrayMember, defineField, defineType } from "sanity";

export const casosExitoBlock = defineType({
  name: "casosExitoBlock",
  title: "Casos de éxito",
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
      initialValue: "Casos de éxito",
    }),
    defineField({
      name: "titular",
      title: "Titular",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "casos",
      title: "Casos",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "casoItem",
          fields: [
            defineField({
              name: "cliente",
              title: "Cliente",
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
              name: "imagen",
              title: "Imagen",
              type: "image",
              options: { hotspot: true },
            }),
            defineField({
              name: "imagenAlt",
              title: "Texto alternativo de la imagen",
              type: "string",
            }),
            defineField({
              name: "servicios",
              title: "Servicios realizados",
              type: "array",
              of: [{ type: "string" }],
              validation: (rule) => rule.min(1),
            }),
          ],
          preview: {
            select: { title: "cliente", subtitle: "texto", media: "imagen" },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "titular", subtitle: "antetitulo" },
    prepare({ title, subtitle }) {
      return {
        title: title || "Casos de éxito",
        subtitle: subtitle || "Carrusel de casos",
      };
    },
  },
});
