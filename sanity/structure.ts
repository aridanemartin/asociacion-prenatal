import type {StructureBuilder, StructureResolver} from 'sanity/structure'

const single = (S: StructureBuilder, type: string, title: string) =>
  S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type).title(title))

const typeList = (S: StructureBuilder, type: string, title: string) =>
  S.listItem().title(title).child(S.documentTypeList(type).title(title))

// El menú del panel sigue el orden de la web.
export const structure: StructureResolver = (S) =>
  S.list()
    .title('¿Qué quiere cambiar?')
    .items([
      typeList(S, 'novedad', '1 · Noticias, eventos y convocatorias'),
      typeList(S, 'curso', '2 · Cursos y formaciones'),
      typeList(S, 'pagina', '3 · Páginas de la web (Quiénes somos, Actividades…)'),
      typeList(S, 'miembro', '4 · Miembros de la asociación (añadir o quitar)'),
      single(S, 'contacto', '5 · Datos de contacto y redes'),
    ])
