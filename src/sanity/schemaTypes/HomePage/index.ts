import { defineField, defineType } from "sanity";

export const homePageType = defineType({
  name: "homePage",
  title: "Página de Inicio",
  type: "document",
  icon: () => "🏠",
  fields: [
    defineField({
      name: "heroTitle",
      title: "Título del Hero",
      type: "string",
      initialValue: "Juntos y Más",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Subtítulo del Hero",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "heroBadge",
      title: "Badge del Hero",
      type: "string",
      initialValue: "Desde Punta Cana",
    }),
    defineField({
      name: "heroImage",
      title: "Imagen del Hero",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "featuredEpisode",
      title: "Episodio Destacado",
      type: "reference",
      to: [{ type: "episode" }],
      description: "Episodio que se muestra en la sección principal.",
    }),
    defineField({
      name: "aboutPreviewTitle",
      title: "Título de Vista Previa - Sobre Nosotros",
      type: "string",
    }),
    defineField({
      name: "aboutPreviewText",
      title: "Texto de Vista Previa - Sobre Nosotros",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "aboutPreviewImage",
      title: "Imagen Principal - Sobre Nosotros",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "aboutPreviewSecondImage",
      title: "Imagen Secundaria - Sobre Nosotros",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "stats",
      title: "Estadísticas",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "value", title: "Valor", type: "string" }),
            defineField({ name: "label", title: "Etiqueta", type: "string" }),
            defineField({
              name: "icon",
              title: "Icono",
              type: "string",
              options: {
                list: [
                  { title: "Micrófono", value: "mic" },
                  { title: "Personas", value: "users" },
                  { title: "Globo", value: "globe" },
                  { title: "Corazón", value: "heart" },
                  { title: "Play", value: "play" },
                  { title: "Estrella", value: "star" },
                ],
              },
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "value" },
          },
        },
      ],
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: "sponsorTitle",
      title: "Título de Sección de Patrocinadores",
      type: "string",
    }),
    defineField({
      name: "sponsorSubtitle",
      title: "Subtítulo de Sección de Patrocinadores",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "newsletterTitle",
      title: "Título de Newsletter",
      type: "string",
    }),
    defineField({
      name: "newsletterSubtitle",
      title: "Subtítulo de Newsletter",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "clips",
      title: "Clips Destacados",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", title: "Cita / Título", type: "string" }),
            defineField({ name: "guestName", title: "Nombre del Invitado", type: "string" }),
            defineField({ name: "videoUrl", title: "URL del Video", type: "url" }),
            defineField({ name: "thumbnail", title: "Miniatura", type: "image", options: { hotspot: true } }),
          ],
          preview: {
            select: { title: "title", subtitle: "guestName" },
          },
        },
      ],
      validation: (rule) => rule.max(3),
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Página de Inicio" };
    },
  },
});
