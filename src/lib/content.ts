import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { projectId, dataset } from '../../sanity/env';
import { cursosEjemplo } from '../data/cursos-ejemplo';
import type { Contacto, Curso, Foto, Miembro, Novedad, Pagina } from './types';

export type { Bloque, BloqueFoto, BloqueTexto, Contacto, Curso, Foto, Miembro, Novedad, Pagina } from './types';

// Todo el contenido se lee del panel de Sanity (en /admin) al compilar la web.
const client = createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: false });

const builder = createImageUrlBuilder({ projectId, dataset });

/** Imagen de Sanity tal cual se guarda (con el recorte y el punto de interés que se elijan en el panel). */
type ImagenSanity = { asset: { _ref: string }; crop?: unknown; hotspot?: unknown };

/**
 * Imagen para la vista previa al compartir un enlace (Open Graph): 1200×630 en JPG,
 * que es el tamaño y formato que mejor aceptan WhatsApp, Facebook, LinkedIn y X.
 * Se recorta alrededor del punto de interés elegido en el panel.
 */
const ogImageUrl = (imagen: ImagenSanity) =>
  builder.image(imagen).width(1200).height(630).fit('crop').format('jpg').quality(80).url();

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

const CURSO = `{
  "id": _id, "slug": slug.current, titulo, resumen, presentacion,
  aprendizajes, modalidad, duracion, metodologia, dirigidoA, acreditacion,
  plazas, precio, fechas, emailInscripcion, enlaceInscripcion, destacado, orden,
  "foto": select(defined(foto.imagen.asset) => foto${PHOTO}),
  "fotos": coalesce(${PHOTOS}, []),
  // Imagen al compartir: la elegida para redes; si no hay, el cartel; si no, la primera foto.
  "imagenCompartir": coalesce(
    select(defined(imagenCompartir.asset) => imagenCompartir{asset, crop, hotspot}),
    select(defined(foto.imagen.asset) => foto.imagen{asset, crop, hotspot}),
    fotos[defined(imagen.asset)][0].imagen{asset, crop, hotspot}
  )
}`;

/** El curso tal como llega de Sanity: la imagen para compartir aún no es una URL. */
type CursoSanity = Omit<Curso, 'imagenCompartir'> & { imagenCompartir?: ImagenSanity | null };

const normalizarCurso = ({ imagenCompartir, ...curso }: CursoSanity): Curso => ({
  ...curso,
  imagenCompartir: imagenCompartir ? ogImageUrl(imagenCompartir) : undefined,
  foto: curso.foto ?? undefined,
  fotos: curso.fotos ?? [],
  aprendizajes: (curso.aprendizajes ?? []).filter(Boolean),
});

export async function getCursos(): Promise<Curso[]> {
  const cursos = await fetchSanity<CursoSanity[]>(
    'los cursos y formaciones',
    `*[_type == "curso" && defined(slug.current)] | order(coalesce(orden, 9999) asc, titulo asc) ${CURSO}`,
  );

  // Mientras no haya cursos publicados se muestra el curso de ejemplo.
  if (cursos.length === 0) return cursosEjemplo;

  return cursos.map(normalizarCurso);
}

export async function getCurso(slug: string): Promise<Curso | null> {
  const curso = await fetchSanity<CursoSanity | null>(
    `el curso «${slug}»`,
    `*[_type == "curso" && slug.current == $slug][0] ${CURSO}`,
    { slug },
  );

  if (curso) return normalizarCurso(curso);
  return cursosEjemplo.find((item) => item.slug === slug) ?? null;
}

const MIEMBRO = `{
  "id": _id, nombre, cargo, grupo, bio, email, orden,
  "foto": select(defined(foto.imagen.asset) => foto${PHOTO})
}`;

export async function getMiembros(): Promise<Miembro[]> {
  const miembros = await fetchSanity<Miembro[]>(
    'los miembros de la asociación',
    `*[_type == "miembro"] | order(coalesce(orden, 9999) asc, nombre asc) ${MIEMBRO}`,
  );

  return miembros.map((miembro) => ({ ...miembro, foto: miembro.foto ?? undefined }));
}

export const getContact = () =>
  fetchSanity<Contacto | null>(
    'los datos de contacto',
    `*[_id == "contacto"][0]{ email, telefono, direccion, horario, instagram, facebook }`,
  );

/** Mantiene los saltos de línea (se usa en los horarios). */
export const splitLines = (text?: string) => (text ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
