import { defineField, defineType } from "sanity";

export const aboutPageType = defineType({
  name: "aboutPage",
  title: "Sobre el Programa",
  type: "document",
  icon: () => "ℹ️",
  fields: [
    defineField({
      name: "heroImage",
      title: "Imagen del Hero",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      initialValue: "Sobre Juntos y Más",
    }),
    defineField({
      name: "subtitle",
      title: "Subtítulo",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "origin",
      title: "Origen del Programa",
      type: "array",
      of: [{ type: "block" }],
      description: "Historia de cómo comenzó el programa.",
    }),
    defineField({
      name: "mission",
      title: "Misión",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "vision",
      title: "Visión",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "hosts",
      title: "Presentadores",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "name", title: "Nombre", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "role", title: "Rol / Título", type: "string" }),
            defineField({ name: "label", title: "Etiqueta (ej: Co-Presentador)", type: "string" }),
            defineField({ name: "photo", title: "Foto", type: "image", options: { hotspot: true } }),
            defineField({ name: "bio", title: "Biografía", type: "array", of: [{ type: "block" }] }),
          ],
          preview: {
            select: { title: "name", subtitle: "role", media: "photo" },
          },
        },
      ],
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: "hostsQuote",
      title: "Cita de los Presentadores",
      type: "text",
      rows: 2,
      description: "Frase destacada que aparece debajo de las biografías.",
    }),
    defineField({
      name: "values",
      title: "Valores",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", title: "Título", type: "string" }),
            defineField({ name: "description", title: "Descripción", type: "text", rows: 2 }),
            defineField({
              name: "icon",
              title: "Icono",
              type: "string",
              options: {
                list: [
                  { title: "Corazón", value: "heart" },
                  { title: "Estrella", value: "star" },
                  { title: "Personas", value: "users" },
                  { title: "Micrófono", value: "mic" },
                  { title: "Globo", value: "globe" },
                  { title: "Rayo", value: "zap" },
                  { title: "Bombilla", value: "lightbulb" },
                  { title: "Escudo", value: "shield" },
                ],
              },
            }),
          ],
          preview: {
            select: { title: "title" },
          },
        },
      ],
    }),
    defineField({
      name: "topics",
      title: "Temas que Cubre el Programa",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "trailerVideoId",
      title: "ID de Video Trailer (YouTube)",
      type: "string",
      description: "Solo el ID del video, ej: ocGJWc2F1Yk",
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Sobre el Programa" };
    },
  },
});
