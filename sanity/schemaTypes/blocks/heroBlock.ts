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
      name: "boton",
      title: "Botón",
      type: "enlace",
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
