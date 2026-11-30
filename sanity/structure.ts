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
      typeList(S, 'pagina', '2 · Páginas de la web (Quiénes somos, Actividades…)'),
      single(S, 'contacto', '3 · Datos de contacto y redes'),
    ])
