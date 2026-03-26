import { defineField, defineType } from "sanity";

export const seoType = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({
      name: "metaTitle",
      title: "Título Meta",
      type: "string",
      description: "Título que aparece en los resultados de búsqueda (50-60 caracteres ideal).",
      validation: (rule) => rule.max(70),
    }),
    defineField({
      name: "metaDescription",
      title: "Descripción Meta",
      type: "text",
      rows: 3,
      description: "Descripción para motores de búsqueda (150-160 caracteres ideal).",
      validation: (rule) => rule.max(170),
    }),
    defineField({
      name: "ogImage",
      title: "Imagen para Redes Sociales",
      type: "image",
      description: "Imagen que se muestra al compartir en redes sociales (1200x630px recomendado).",
      options: { hotspot: true },
    }),
  ],
});

export const socialLinkType = defineType({
  name: "socialLink",
  title: "Enlace de Red Social",
  type: "object",
  fields: [
    defineField({
      name: "platform",
      title: "Plataforma",
      type: "string",
      options: {
        list: [
          { title: "YouTube", value: "youtube" },
          { title: "Instagram", value: "instagram" },
          { title: "Facebook", value: "facebook" },
          { title: "X / Twitter", value: "twitter" },
          { title: "TikTok", value: "tiktok" },
          { title: "LinkedIn", value: "linkedin" },
          { title: "WhatsApp", value: "whatsapp" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "platform", subtitle: "url" },
  },
});
