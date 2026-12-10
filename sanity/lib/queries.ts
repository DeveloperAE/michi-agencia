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
      boton{etiqueta, url},
      botonSecundario{etiqueta, url},
      beneficios,
      tarjetas[]{_key, titulo, texto, icono}
    },
    _type == "serviciosBlock" => {
      antetitulo,
      titular,
      bajada,
      items[]{_key, icono, titulo, texto, enlace{etiqueta, url}}
    },
    _type == "casosExitoBlock" => {
      antetitulo,
      titular,
      casos[]{
        _key,
        cliente,
        texto,
        imagen,
        imagenAlt,
        servicios
      }
    },
    _type == "procesoBlock" => {
      antetitulo,
      titular,
      bajada,
      pasoActivoInicial,
      etiquetaTimeline,
      pasos[]{
        _key,
        icono,
        etiqueta,
        titulo,
        texto,
        badge,
        tags,
        imagen,
        imagenAlt
      }
    },
    _type == "faqBlock" => {
      antetitulo,
      titular,
      bajada,
      boton{etiqueta, url},
      preguntas[]{_key, pregunta, respuesta}
    },
    _type == "cotizacionBlock" => {
      antetitulo,
      titular,
      bajada,
      telefono,
      email,
      direccion,
      formTitular,
      formTitularAcento,
      formBajada,
      serviciosOpciones,
      privacidad{etiqueta, url},
      botonEtiqueta,
      notaPie
    }
  }
}`;

export const ajustesQuery = defineQuery(`
  *[_id == "ajustes"][0]{
    nombre,
    logo,
    eslogan,
    menu[]{etiqueta, url},
    telefono,
    email,
    direccion,
    boton{etiqueta, url},
    footerBoton{etiqueta, url},
    legales[]{etiqueta, url},
    redes[]{_key, red, etiqueta, url},
    ubicacion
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
