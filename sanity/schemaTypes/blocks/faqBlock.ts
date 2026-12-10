import { defineArrayMember, defineField, defineType } from "sanity";

export const faqBlock = defineType({
  name: "faqBlock",
  title: "Preguntas frecuentes",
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
      initialValue: "Preguntas frecuentes",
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
      name: "boton",
      title: "Botón",
      type: "enlace",
    }),
    defineField({
      name: "preguntas",
      title: "Preguntas",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "faqItem",
          fields: [
            defineField({
              name: "pregunta",
              title: "Pregunta",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "respuesta",
              title: "Respuesta",
              type: "text",
              rows: 4,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "pregunta", subtitle: "respuesta" },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "titular", subtitle: "antetitulo" },
    prepare({ title, subtitle }) {
      return {
        title: title || "Preguntas frecuentes",
        subtitle: subtitle || "FAQ",
      };
    },
  },
});
