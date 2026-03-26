import type { StructureResolver } from "sanity/structure";

const singletonTypes = new Set([
  "homePage",
  "aboutPage",
  "contactPage",
  "sponsorsPage",
  "privacyPolicy",
  "termsOfService",
  "siteSettings",
]);

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Juntos y Más")
    .items([
      S.listItem()
        .title("Contenido")
        .child(
          S.list()
            .title("Contenido")
            .items([
              S.documentTypeListItem("episode").title("Episodios"),
              S.documentTypeListItem("blogPost").title("Blog"),
              S.documentTypeListItem("guest").title("Invitados"),
            ])
        ),

      S.divider(),

      S.listItem()
        .title("Páginas")
        .child(
          S.list()
            .title("Páginas")
            .items([
              S.listItem()
                .title("Inicio")
                .child(
                  S.document()
                    .schemaType("homePage")
                    .documentId("homePage")
                    .title("Página de Inicio")
                ),
              S.listItem()
                .title("Sobre el Programa")
                .child(
                  S.document()
                    .schemaType("aboutPage")
                    .documentId("aboutPage")
                    .title("Sobre el Programa")
                ),
              S.listItem()
                .title("Contacto")
                .child(
                  S.document()
                    .schemaType("contactPage")
                    .documentId("contactPage")
                    .title("Página de Contacto")
                ),
              S.listItem()
                .title("Patrocinadores")
                .child(
                  S.document()
                    .schemaType("sponsorsPage")
                    .documentId("sponsorsPage")
                    .title("Página de Patrocinadores")
                ),
            ])
        ),

      S.divider(),

      S.listItem()
        .title("Documentos Legales")
        .child(
          S.list()
            .title("Documentos Legales")
            .items([
              S.listItem()
                .title("Política de Privacidad")
                .child(
                  S.document()
                    .schemaType("privacyPolicy")
                    .documentId("privacyPolicy")
                    .title("Política de Privacidad")
                ),
              S.listItem()
                .title("Términos de Servicio")
                .child(
                  S.document()
                    .schemaType("termsOfService")
                    .documentId("termsOfService")
                    .title("Términos de Servicio")
                ),
            ])
        ),

      S.divider(),

      S.listItem()
        .title("Configuración")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Configuración del Sitio")
        ),

      ...S.documentTypeListItems().filter(
        (listItem) => !singletonTypes.has(listItem.getId() ?? "")
      ),
    ]);
