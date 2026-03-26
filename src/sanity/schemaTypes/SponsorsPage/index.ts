import { defineField, defineType } from "sanity";

export const sponsorsPageType = defineType({
  name: "sponsorsPage",
  title: "Página de Patrocinadores",
  type: "document",
  icon: () => "🤝",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      initialValue: "Patrocina Juntos y Más",
    }),
    defineField({
      name: "subtitle",
      title: "Subtítulo",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "heroImage",
      title: "Imagen del Hero",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "audienceStats",
      title: "Estadísticas de Audiencia",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "value", title: "Valor", type: "string" }),
            defineField({ name: "label", title: "Etiqueta", type: "string" }),
          ],
          preview: {
            select: { title: "label", subtitle: "value" },
          },
        },
      ],
    }),
    defineField({
      name: "tiers",
      title: "Niveles de Patrocinio",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "name", title: "Nombre del Nivel", type: "string" }),
            defineField({ name: "price", title: "Precio", type: "string" }),
            defineField({ name: "description", title: "Descripción", type: "text", rows: 2 }),
            defineField({
              name: "features",
              title: "Características",
              type: "array",
              of: [{ type: "string" }],
            }),
            defineField({
              name: "highlighted",
              title: "Destacado",
              type: "boolean",
              initialValue: false,
            }),
          ],
          preview: {
            select: { title: "name", subtitle: "price" },
          },
        },
      ],
    }),
    defineField({
      name: "sponsorLogos",
      title: "Logos de Patrocinadores Actuales",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "name", title: "Nombre", type: "string" }),
            defineField({ name: "logo", title: "Logo", type: "image" }),
            defineField({ name: "url", title: "Sitio Web", type: "url" }),
          ],
          preview: {
            select: { title: "name", media: "logo" },
          },
        },
      ],
    }),
    defineField({
      name: "ctaTitle",
      title: "Título del CTA",
      type: "string",
    }),
    defineField({
      name: "ctaText",
      title: "Texto del CTA",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "contactEmail",
      title: "Email para Patrocinios",
      type: "string",
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Página de Patrocinadores" };
    },
  },
});
