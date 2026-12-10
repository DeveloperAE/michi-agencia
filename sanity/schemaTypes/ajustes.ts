import { defineArrayMember, defineField, defineType } from "sanity";

export const ajustes = defineType({
  name: "ajustes",
  title: "Ajustes",
  type: "document",
  fields: [
    defineField({
      name: "nombre",
      title: "Nombre del sitio",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
    }),
    defineField({
      name: "eslogan",
      title: "Eslogan",
      type: "string",
      description: "Se muestra bajo el logo en el pie. Ejemplo: Agencia digital.",
    }),
    defineField({
      name: "menu",
      title: "Menú",
      type: "array",
      of: [{ type: "enlace" }],
    }),
    defineField({
      name: "telefono",
      title: "Teléfono",
      type: "string",
      description: "Ejemplo: +51 930 619 909.",
    }),
    defineField({
      name: "email",
      title: "Correo",
      type: "string",
    }),
    defineField({
      name: "direccion",
      title: "Dirección",
      type: "string",
    }),
    defineField({
      name: "boton",
      title: "Botón del encabezado",
      type: "enlace",
    }),
    defineField({
      name: "footerBoton",
      title: "Botón del pie",
      type: "enlace",
      description: "Ejemplo: Agendar una llamada.",
    }),
    defineField({
      name: "legales",
      title: "Enlaces legales",
      type: "array",
      of: [{ type: "enlace" }],
    }),
    defineField({
      name: "redes",
      title: "Redes sociales",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "redSocial",
          fields: [
            defineField({
              name: "red",
              title: "Red",
              type: "string",
              options: {
                list: [
                  { title: "Instagram", value: "instagram" },
                  { title: "WhatsApp", value: "whatsapp" },
                  { title: "Facebook", value: "facebook" },
                  { title: "LinkedIn", value: "linkedin" },
                  { title: "Otra", value: "otra" },
                ],
                layout: "dropdown",
              },
              initialValue: "instagram",
            }),
            defineField({
              name: "etiqueta",
              title: "Etiqueta",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (rule) =>
                rule.required().uri({
                  allowRelative: true,
                  scheme: ["http", "https", "mailto", "tel"],
                }),
            }),
          ],
          preview: {
            select: { title: "etiqueta", subtitle: "red" },
          },
        }),
      ],
    }),
    defineField({
      name: "ubicacion",
      title: "Ubicación (pie)",
      type: "string",
      description: "Ejemplo: Lima, Perú.",
      initialValue: "Lima, Perú",
    }),
  ],
});
