# Asociación Prenatal

Web de la **Asociación Prenatal**: acompañamiento en el embarazo, el parto y la crianza.

Construida con [Astro](https://astro.build) y **Sanity Studio** incrustado en `/admin`, para que la
asociación pueda editar todo el contenido (noticias, páginas, fotos y datos de contacto) sin tocar código.

## Stack

| Pieza            | Versión / notas                                                 |
| ---------------- | --------------------------------------------------------------- |
| Astro            | 7.x, salida estática                                            |
| Sanity Studio    | `@sanity/astro`, panel en `/admin`                              |
| React            | Solo lo que necesita el Studio                                  |
| Estilos          | CSS propio en `src/styles/global.css` (sin framework)           |
| Contenido        | Todo desde Sanity al compilar (no hay CMS en el cliente)         |

## Puesta en marcha

Requisitos: Node 20+ y npm.

```bash
npm install
cp .env.example .env   # y rellena el id del proyecto de Sanity
npm run dev            # web en http://localhost:4321
```

El panel de edición queda en <http://localhost:4321/admin>.

### 1. Crear el proyecto de Sanity

1. Entra en <https://www.sanity.io/manage> y crea un proyecto (plan gratuito).
2. Crea un dataset llamado `production` con visibilidad **public**.
3. Copia el **Project ID** y pégalo en `.env`:

   ```dotenv
   PUBLIC_SANITY_PROJECT_ID=tu_project_id
   PUBLIC_SANITY_DATASET=production
   ```

4. En **API → CORS origins** añade los orígenes que vayan a usar el panel:
   - `http://localhost:4321` (con *Allow credentials*)
   - el dominio de producción cuando exista.

El project id y el dataset no son secretos: viajan en cada petición pública y por eso usan el
prefijo `PUBLIC_`.

### 2. Editar contenido

Con el servidor levantado, abre `/admin` e inicia sesión con la cuenta de Sanity. El menú del panel
sigue el orden de la web:

1. **Noticias, eventos y convocatorias** — novedades que aparecen en portada y en `/noticias`.
2. **Cursos y formaciones** — cada curso genera su página en `/cursos/<direccion>` y aparece en
   `/cursos` y (si está marcado como destacado) en la portada.
3. **Páginas de la web** — páginas sueltas («Quiénes somos», «Actividades»…) con su texto y galería.
4. **Miembros de la asociación** — para **añadir** una persona cree una ficha nueva; para
   **quitar** a alguien, abra su ficha y bórrela. Los miembros aparecen en `/miembros` y los
   primeros también en la portada.
5. **Datos de contacto y redes** — ficha única con correo, teléfono, sede, horario y redes.

Las páginas con `slug` generan su propia ruta (`/quienes-somos`, `/actividades`…) y aparecen
automáticamente en el menú, ordenadas por el campo **Orden en el menú**.

### Cursos: el ejemplo de RCP neonatal

El curso de ejemplo **«Curso de RCP neonatal para profesionales»** vive en
`src/data/cursos-ejemplo.ts` y se muestra en `/cursos` mientras no haya ningún curso publicado en
el panel. En cuanto cree un curso real en Sanity, el ejemplo deja de mostrarse.

Para publicarlo de verdad, cree un curso en `/admin` → **Cursos y formaciones** y copie allí los
textos del ejemplo (título, presentación, «¿Qué aprenderás?», modalidad, duración, destinatarios,
acreditación, plazas…). El correo de inscripción del ejemplo estaba incompleto: complete la
dirección en el campo **Correo para inscribirse** o deje el campo vacío para usar el correo de
contacto de la asociación.

Las fotos del curso no se guardan en el repositorio: se suben desde el panel y Sanity las almacena
como assets. Use el campo **Imagen o cartel** para la foto principal y **Fotos del curso** para la
galería. La web las sirve desde el CDN de Sanity (`cdn.sanity.io`).

## Scripts

| Comando           | Qué hace                                                        |
| ----------------- | --------------------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga en caliente                   |
| `npm run build`   | Genera el sitio estático en `dist/`                             |
| `npm run preview` | Sirve `dist/` para revisar el resultado                          |
| `npm run check`   | Comprueba tipos y rutas (`astro check`)                          |

## Estructura

```
sanity/                  Configuración del Studio y esquemas de contenido
  schemas/               novedad, curso, miembro, pagina, contacto y el objeto foto
  structure.ts           Menú del panel
src/
  components/            PageHead, NovedadCard, CursoCard, CuerpoRico, Gallery
  data/site.ts           Nombre, textos de portada y datos del desarrollador
  data/cursos-ejemplo.ts Curso de muestra (RCP neonatal) hasta publicar cursos reales
  layouts/Base.astro     Cabecera, menú, pie y metadatos
  lib/                   Cliente de Sanity, tipos y render de texto enriquecido
  pages/                 Portada, noticias, cursos, miembros, páginas dinámicas, contacto y 404
  styles/global.css      Todos los estilos
public/                  Favicon y estáticos
```

## Despliegue

El sitio es estático: funciona en Vercel, Netlify o cualquier hosting de ficheros. Recuerda definir
`PUBLIC_SANITY_PROJECT_ID` y `PUBLIC_SANITY_DATASET` en el entorno de despliegue y añadir el dominio
final a los CORS origins de Sanity.

> El contenido se lee en el momento del build. Si se edita algo en el panel, hay que volver a
> desplegar (o lanzar un *deploy hook*) para verlo publicado.

## Pendiente para la primera publicación

- [ ] Rellenar `.env` con el project id real.
- [ ] Descomentar `site` en `astro.config.mjs` con el dominio definitivo.
- [ ] Sustituir los textos de `src/data/site.ts` por los definitivos.
- [ ] Añadir imágenes OG y un favicon definitivo si se quiere.
- [ ] Confirmar el consentimiento de las personas que aparecen en las fotos del curso.
- [ ] Revisar aviso legal y política de privacidad si se recogen datos.
