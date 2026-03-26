import { defineField, defineType } from "sanity";

export const guestType = defineType({
  name: "guest",
  title: "Invitado",
  type: "document",
  icon: () => "👤",
  fields: [
    defineField({
      name: "name",
      title: "Nombre",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Rol / Ocupación",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "photo",
      title: "Foto",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "bio",
      title: "Biografía Corta",
      type: "text",
      rows: 3,
      description: "Se muestra en las tarjetas de invitados.",
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: "fullBio",
      title: "Biografía Completa",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "socialLinks",
      title: "Redes Sociales",
      type: "array",
      of: [{ type: "socialLink" }],
    }),
    defineField({
      name: "featured",
      title: "Invitado Destacado",
      type: "boolean",
      description: "Mostrar en la sección de invitados destacados en la página de inicio.",
      initialValue: false,
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "role",
      media: "photo",
    },
  },
});
