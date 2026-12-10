import { defineArrayMember, defineField, defineType } from "sanity";

export const heroBlock = defineType({
  name: "heroBlock",
  title: "Hero",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
    }),
    defineField({
      name: "variant",
      title: "Variante",
      type: "string",
      initialValue: "split",
      hidden: true,
      options: {
        list: [{ title: "Dividido", value: "split" }],
      },
    }),
    defineField({
      name: "antetitulo",
      title: "Antetítulo",
      type: "string",
    }),
    defineField({
      name: "titular",
      title: "Titular",
      description:
        "Una sola frase. Selecciona las palabras en color de marca y pulsa Acento.",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Título", value: "normal" }],
          lists: [],
          marks: {
            decorators: [{ title: "Acento", value: "acento" }],
            annotations: [],
          },
        }),
      ],
      validation: (rule) => rule.required().max(1),
    }),
    defineField({
      name: "bajada",
      title: "Bajada",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [],
          marks: {
            decorators: [
              { title: "Negrita", value: "strong" },
              { title: "Cursiva", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Enlace",
                fields: [
                  defineField({
                    name: "href",
                    title: "URL",
                    type: "url",
                    validation: (rule) =>
                      rule.uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] }),
                  }),
                ],
              },
            ],
          },
        }),
      ],
    }),
    defineField({
      name: "boton",
      title: "Botón principal",
      type: "enlace",
    }),
    defineField({
      name: "botonSecundario",
      title: "Botón secundario",
      type: "enlace",
    }),
    defineField({
      name: "beneficios",
      title: "Beneficios",
      description: "Textos cortos debajo de los botones, con check.",
      type: "array",
      of: [{ type: "string" }],
      validation: (rule) => rule.max(4),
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
      name: "tarjetas",
      title: "Tarjetas flotantes",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "tarjeta",
          fields: [
            defineField({
              name: "titulo",
              title: "Título",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "texto",
              title: "Texto",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "icono",
              title: "Icono",
              type: "string",
              initialValue: "capas",
              options: {
                list: [
                  { title: "Capas", value: "capas" },
                  { title: "Rayo", value: "rayo" },
                ],
                layout: "radio",
              },
            }),
          ],
          preview: {
            select: { title: "titulo", subtitle: "texto" },
          },
        }),
      ],
      validation: (rule) => rule.max(2),
    }),
  ],
  preview: {
    select: { title: "titular", media: "imagen" },
    prepare({ title, media }) {
      const text = Array.isArray(title)
        ? title
            .flatMap((block) => block?.children ?? [])
            .map((child) => child?.text ?? "")
            .join("")
        : title;

      return { title: text || "Hero", subtitle: "Hero", media };
    },
  },
});
