import { defineField, defineType } from "sanity";

export const episodeType = defineType({
  name: "episode",
  title: "Episodio",
  type: "document",
  icon: () => "🎬",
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
      name: "episodeNumber",
      title: "Número de Episodio",
      type: "number",
      validation: (rule) => rule.required().positive().integer(),
    }),
    defineField({
      name: "guest",
      title: "Invitado",
      type: "reference",
      to: [{ type: "guest" }],
    }),
    defineField({
      name: "description",
      title: "Descripción Corta",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(300),
    }),
    defineField({
      name: "thumbnail",
      title: "Miniatura",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "videoUrl",
      title: "URL del Video (YouTube)",
      type: "url",
      description: "URL completa del video de YouTube.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "duration",
      title: "Duración",
      type: "string",
      description: "Ej: 45 min",
    }),
    defineField({
      name: "publishedAt",
      title: "Fecha de Publicación",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tags",
      title: "Etiquetas",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "keyPoints",
      title: "Puntos Clave",
      type: "array",
      of: [{ type: "string" }],
      description: "Temas principales discutidos en el episodio.",
    }),
    defineField({
      name: "content",
      title: "Contenido Completo",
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
    }),
    defineField({
      name: "relatedEpisodes",
      title: "Episodios Relacionados",
      type: "array",
      of: [{ type: "reference", to: [{ type: "episode" }] }],
      validation: (rule) => rule.max(3),
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  orderings: [
    {
      title: "Número de Episodio (Desc)",
      name: "episodeNumberDesc",
      by: [{ field: "episodeNumber", direction: "desc" }],
    },
    {
      title: "Fecha de Publicación (Desc)",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      episodeNumber: "episodeNumber",
      media: "thumbnail",
      guestName: "guest.name",
    },
    prepare({ title, episodeNumber, media, guestName }) {
      return {
        title: `EP. ${episodeNumber}: ${title}`,
        subtitle: guestName ? `Con ${guestName}` : undefined,
        media,
      };
    },
  },
});
