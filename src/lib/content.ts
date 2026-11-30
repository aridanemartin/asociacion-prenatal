import { createClient } from '@sanity/client';
import { projectId, dataset } from '../../sanity/env';
import type { Contacto, Foto, Novedad, Pagina } from './types';

export type { Bloque, BloqueFoto, BloqueTexto, Contacto, Foto, Novedad, Pagina } from './types';

// Todo el contenido se lee del panel de Sanity (en /admin) al compilar la web.
const client = createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: false });

/** Consulta Sanity y da un error claro cuando el panel no responde. */
async function fetchSanity<T>(recurso: string, query: string, params: Record<string, unknown> = {}): Promise<T> {
  try {
    return await client.fetch<T>(query, params);
  } catch (e) {
    throw new Error(`No se pudo leer ${recurso} del panel (Sanity, proyecto ${projectId}): ${(e as Error).message}`);
  }
}

const PHOTO = `{ "url": imagen.asset->url, "alt": descripcion }`;
const PHOTOS = `fotos[defined(imagen.asset)]${PHOTO}`;
// Texto enriquecido con cada foto intercalada resuelta a su URL.
const BODY = `cuerpo[]{
  _type, _key, style, listItem, level, children, markDefs,
  "url": select(_type == "foto" => imagen.asset->url),
  "alt": select(_type == "foto" => descripcion)
}`;

/** Redimensiona la foto en el CDN de Sanity y la sirve en un formato moderno. */
export const imageUrl = (foto: Foto, width = 1200) =>
  foto.url.includes('cdn.sanity.io') ? `${foto.url}?w=${width}&auto=format` : foto.url;

export async function getNews(): Promise<Novedad[]> {
  const news = await fetchSanity<Novedad[]>(
    'las noticias, eventos y convocatorias',
    `*[_type == "novedad" && !(_id in path("drafts.**"))] | order(fecha desc) {
      "id": _id, etiqueta, titulo, fecha, resumen, enlace,
      "foto": select(defined(foto.imagen.asset) => foto${PHOTO})
    }`,
  );

  return news.map((item) => ({ ...item, foto: item.foto ?? undefined, enlace: item.enlace ?? undefined }));
}

const PAGE = `{
  "id": _id, "slug": slug.current, titulo, resumen,
  "cuerpo": ${BODY},
  "fotos": coalesce(${PHOTOS}, [])
}`;

export async function getPages(): Promise<Pagina[]> {
  return fetchSanity<Pagina[]>(
    'las páginas de la web',
    `*[_type == "pagina" && defined(slug.current)] | order(coalesce(orden, 9999) asc, titulo asc) ${PAGE}`,
  );
}

export async function getPage(slug: string): Promise<Pagina | null> {
  return fetchSanity<Pagina | null>(
    `la página «${slug}»`,
    `*[_type == "pagina" && slug.current == $slug][0] ${PAGE}`,
    { slug },
  );
}

export const getContact = () =>
  fetchSanity<Contacto | null>(
    'los datos de contacto',
    `*[_id == "contacto"][0]{ email, telefono, direccion, horario, instagram, facebook }`,
  );

/** Mantiene los saltos de línea (se usa en los horarios). */
export const splitLines = (text?: string) => (text ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
