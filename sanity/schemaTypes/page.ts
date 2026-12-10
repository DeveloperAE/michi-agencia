import { defineField, defineType } from "sanity";

const reservedSlugs = new Set(["studio", "servicios", "api"]);

export const page = defineType({
  name: "page",
  title: "Página",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) =>
        rule.custom(async (value, context) => {
          const rawId = context.document?._id;
          const id = typeof rawId === "string" ? rawId.replace(/^drafts\./, "") : "";

          if (id === "home") return true;

          const slug = value?.current;
          if (!slug) return "El slug es obligatorio";
          if (reservedSlugs.has(slug)) return "Ese slug está reservado";

          const existing = await context
            .getClient({ apiVersion: "2026-10-26" })
            .fetch<number>(
              `count(*[_type == "page" && slug.current == $slug && !(_id in [$id, $draftId])])`,
              { slug, id, draftId: `drafts.${id}` },
            );

          return existing > 0 ? "Ya existe una página con ese slug" : true;
        }),
    }),
    defineField({
      name: "seoTitle",
      title: "Título SEO",
      type: "string",
      description: "Si queda vacío, se usa el título de la página.",
    }),
    defineField({
      name: "seoDescription",
      title: "Descripción SEO",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "blocks",
      title: "Bloques",
      type: "array",
      of: [
        { type: "heroBlock" },
        { type: "serviciosBlock" },
        { type: "casosExitoBlock" },
        { type: "procesoBlock" },
        { type: "faqBlock" },
        { type: "cotizacionBlock" },
      ],
    }),
  ],
  preview: {
    select: { title: "title", slug: "slug.current" },
    prepare({ title, slug }) {
      return {
        title: title || "Página sin título",
        subtitle: slug ? `/${slug}` : "Inicio",
      };
    },
  },
});
