import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenido")
    .items([
      S.listItem().title("Ajustes").singleton("ajustes"),
      S.listItem().title("Inicio").singleton("home"),
      S.divider(),
      S.listItem()
        .title("Páginas")
        .child(
          S.documentTypeList("page")
            .title("Páginas")
            .filter('_type == "page" && !(_id in ["home", "drafts.home"])'),
        ),
      S.documentTypeListItem("servicio").title("Servicios"),
      S.divider(),
      S.listItem()
        .title("Inicio anterior")
        .child(
          S.document()
            .schemaType("inicio")
            .documentId("inicio")
            .title("Inicio anterior"),
        ),
    ]);
