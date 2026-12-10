import { defineField, defineType } from "sanity";

export const cotizacionBlock = defineType({
  name: "cotizacionBlock",
  title: "Cotización",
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
      initialValue: "Hablemos",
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
      name: "telefono",
      title: "Teléfono / WhatsApp",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "Correo",
      type: "string",
    }),
    defineField({
      name: "direccion",
      title: "Oficina",
      type: "string",
    }),
    defineField({
      name: "formTitular",
      title: "Titular del formulario",
      type: "string",
      initialValue: "Obtén tu cotización,",
    }),
    defineField({
      name: "formTitularAcento",
      title: "Acento del titular del formulario",
      type: "string",
      initialValue: "¡es gratis!",
    }),
    defineField({
      name: "formBajada",
      title: "Bajada del formulario",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "serviciosOpciones",
      title: "Opciones de servicio",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "privacidad",
      title: "Enlace de privacidad",
      type: "enlace",
    }),
    defineField({
      name: "botonEtiqueta",
      title: "Texto del botón",
      type: "string",
      initialValue: "Solicitar mi cotización gratis",
    }),
    defineField({
      name: "notaPie",
      title: "Nota al pie",
      type: "string",
      initialValue: "Sin compromiso. No compartimos tus datos.",
    }),
  ],
  preview: {
    select: { title: "titular", subtitle: "antetitulo" },
    prepare({ title, subtitle }) {
      return {
        title: title || "Cotización",
        subtitle: subtitle || "Formulario de cotización",
      };
    },
  },
});
