# Michi agencia

Sitio en Next.js con el contenido en Sanity. Las páginas se crean en el Studio y se componen con bloques. No hace falta una ruta nueva de código por cada página.

## Requisitos

- Node.js 20.9 o posterior
- Un proyecto de Sanity. Este repo usa el dataset `production`.

## Configuración

Copia las variables de entorno:

```bash
cp .env.example .env.local
```

En `.env.local`:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`: el id del proyecto, visible en sanity.io/manage.
- `NEXT_PUBLIC_SANITY_DATASET`: `production`.

No hay token de escritura en el frontend. El Studio inicia sesión con tu cuenta de Sanity.

El origen `http://localhost:3000` tiene que estar permitido en las CORS origins del proyecto, con credenciales.

## Desarrollo

```bash
npm install
npm run dev
```

- Sitio: http://localhost:3000
- Studio: http://localhost:3000/studio

## Contenido

- **Ajustes** es el header: nombre, logo, menú y botón.
- **Inicio** es la página de la URL `/`. Su id en Sanity es `home`. El slug no cambia esa URL.
- **Páginas** son el resto de URLs, una por slug. Por ejemplo, el slug `nosotros` publica `/nosotros`.
- Los slugs `studio`, `servicios` y `api` están reservados.
- Cada página se arma con el campo **Bloques**. Hoy el único bloque es **Hero** (variante dividida: texto a un lado e imagen al otro).
- **Servicios** siguen siendo fichas en `/servicios/[slug]`, no páginas de bloques.
- **Inicio anterior** conserva el documento publicado antes de este modelo. No se borró.

## Caché

En local el cliente no usa el CDN de Sanity: al publicar, recargar el sitio muestra el cambio. En producción el cliente usa el CDN, así que un cambio puede tardar alrededor de un minuto en verse. Next.js pide el contenido en cada request; no hay una caché adicional de la página.
