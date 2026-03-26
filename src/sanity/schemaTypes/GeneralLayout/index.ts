import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Configuración del Sitio",
  type: "document",
  icon: () => "⚙️",
  fields: [
    defineField({
      name: "siteName",
      title: "Nombre del Sitio",
      type: "string",
      initialValue: "Juntos y Más",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "siteDescription",
      title: "Descripción del Sitio",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "contactEmail",
      title: "Email de Contacto",
      type: "string",
    }),
    defineField({
      name: "contactPhone",
      title: "Teléfono de Contacto",
      type: "string",
    }),
    defineField({
      name: "contactAddress",
      title: "Dirección",
      type: "string",
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp",
      type: "string",
      description: "Número de WhatsApp con código de país (e.g., +18091234567).",
    }),
    defineField({
      name: "socialLinks",
      title: "Redes Sociales",
      type: "array",
      of: [{ type: "socialLink" }],
    }),
    defineField({
      name: "footerText",
      title: "Texto del Footer",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "defaultSeo",
      title: "SEO por Defecto",
      type: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Configuración del Sitio" };
    },
  },
});
