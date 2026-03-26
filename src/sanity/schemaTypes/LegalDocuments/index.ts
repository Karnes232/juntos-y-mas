import { defineField, defineType } from "sanity";

export const privacyPolicyType = defineType({
  name: "privacyPolicy",
  title: "Política de Privacidad",
  type: "document",
  icon: () => "🔒",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      initialValue: "Política de Privacidad",
    }),
    defineField({
      name: "lastUpdated",
      title: "Última Actualización",
      type: "date",
    }),
    defineField({
      name: "content",
      title: "Contenido",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Política de Privacidad" };
    },
  },
});

export const termsOfServiceType = defineType({
  name: "termsOfService",
  title: "Términos de Servicio",
  type: "document",
  icon: () => "📄",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      initialValue: "Términos de Servicio",
    }),
    defineField({
      name: "lastUpdated",
      title: "Última Actualización",
      type: "date",
    }),
    defineField({
      name: "content",
      title: "Contenido",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Términos de Servicio" };
    },
  },
});
