import { defineQuery } from "next-sanity";

const pageFields = `{
  title,
  "slug": slug.current,
  seoTitle,
  seoDescription,
  blocks[]{
    _key,
    _type,
    _type == "heroBlock" => {
      variant,
      antetitulo,
      titular,
      bajada,
      imagen,
      imagenAlt,
      boton{etiqueta, url}
    }
  }
}`;

export const ajustesQuery = defineQuery(`
  *[_id == "ajustes"][0]{
    nombre,
    logo,
    menu[]{etiqueta, url},
    telefono,
    boton{etiqueta, url}
  }
`);

export const homePageQuery = defineQuery(`
  *[_id == "home"][0]${pageFields}
`);

export const pageBySlugQuery = defineQuery(`
  *[_type == "page" && slug.current == $slug && _id != "home"][0]${pageFields}
`);

export const servicioBySlugQuery = defineQuery(`
  *[_type == "servicio" && slug.current == $slug][0]{
    titulo,
    resumen,
    cuerpo,
    portada,
    "slug": slug.current
  }
`);
