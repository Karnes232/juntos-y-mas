import { defineField, defineType } from "sanity";

export const contactPageType = defineType({
  name: "contactPage",
  title: "Página de Contacto",
  type: "document",
  icon: () => "📬",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      initialValue: "Contáctanos",
    }),
    defineField({
      name: "subtitle",
      title: "Subtítulo",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
    }),
    defineField({
      name: "phone",
      title: "Teléfono",
      type: "string",
    }),
    defineField({
      name: "address",
      title: "Dirección",
      type: "string",
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp",
      type: "string",
      description: "Número completo con código de país.",
    }),
    defineField({
      name: "socialLinks",
      title: "Redes Sociales",
      type: "array",
      of: [{ type: "socialLink" }],
    }),
    defineField({
      name: "formSubjects",
      title: "Opciones del Formulario - Asunto",
      type: "array",
      of: [{ type: "string" }],
      description: "Opciones para el menú desplegable de asunto en el formulario.",
      initialValue: [
        "Consulta General",
        "Quiero ser Invitado",
        "Patrocinio",
        "Colaboración",
        "Prensa",
        "Otro",
      ],
    }),
    defineField({
      name: "mapEmbedUrl",
      title: "URL de Google Maps Embed",
      type: "url",
      description: "URL del iframe de Google Maps.",
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Página de Contacto" };
    },
  },
});
