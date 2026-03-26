import { defineField, defineType } from "sanity";

export const blogPostType = defineType({
  name: "blogPost",
  title: "Artículo del Blog",
  type: "document",
  icon: () => "📝",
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
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Categoría",
      type: "string",
      options: {
        list: [
          { title: "Turismo", value: "turismo" },
          { title: "Cultura", value: "cultura" },
          { title: "Tecnología", value: "tecnologia" },
          { title: "Behind the Scenes", value: "behind-the-scenes" },
          { title: "Comunidad", value: "comunidad" },
          { title: "Entretenimiento", value: "entretenimiento" },
          { title: "Gastronomía", value: "gastronomia" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Extracto",
      type: "text",
      rows: 3,
      description: "Resumen corto del artículo para las tarjetas de vista previa.",
      validation: (rule) => rule.required().max(250),
    }),
    defineField({
      name: "thumbnail",
      title: "Imagen Principal",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Fecha de Publicación",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "content",
      title: "Contenido",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Texto Alternativo",
              type: "string",
            }),
            defineField({
              name: "caption",
              title: "Leyenda",
              type: "string",
            }),
          ],
        },
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "relatedEpisode",
      title: "Episodio Relacionado",
      type: "reference",
      to: [{ type: "episode" }],
      description: "Vincula este artículo a un episodio del programa.",
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  orderings: [
    {
      title: "Fecha de Publicación (Desc)",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      category: "category",
      media: "thumbnail",
      date: "publishedAt",
    },
    prepare({ title, category, media, date }) {
      const formattedDate = date
        ? new Date(date).toLocaleDateString("es-ES", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })
        : "";
      return {
        title,
        subtitle: `${category ?? ""} · ${formattedDate}`,
        media,
      };
    },
  },
});
