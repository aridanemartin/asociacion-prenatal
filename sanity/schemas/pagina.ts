import {defineArrayMember, defineField, defineType} from 'sanity'
import {fotosField} from './foto'

//Una página suelta de la web: «Quiénes somos», «Actividades», «Servicios»…
export const pagina = defineType({
  name: 'pagina',
  title: 'Página',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Nombre de la página',
      type: 'string',
      description: 'Aparecerá en el menú y como título. Por ejemplo: «Quiénes somos».',
      validation: (r) => r.required().max(60).error('Escriba un nombre (máximo 60 letras).'),
    }),
    defineField({
      name: 'slug',
      title: 'Dirección de la página',
      type: 'slug',
      description: 'Pulse «Generar» para crearla a partir del nombre. No la cambie una vez publicada.',
      options: {source: 'titulo', maxLength: 60},
      validation: (r) => r.required().error('Pulse «Generar» para crear la dirección.'),
    }),
    defineField({
      name: 'orden',
      title: 'Orden en el menú',
      type: 'number',
      description: '1 sale primero. Las páginas con el mismo número se ordenan por nombre.',
    }),
    defineField({
      name: 'resumen',
      title: 'Frase de presentación (opcional)',
      type: 'text',
      rows: 2,
      description: 'Una frase corta que se ve debajo del título. Por ejemplo: «Quiénes formamos la asociación y qué hacemos».',
      validation: (r) => r.max(200).error('La frase no puede pasar de 200 letras.'),
    }),
    defineField({
      name: 'cuerpo',
      title: 'Contenido de la página',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Título', value: 'h2'},
            {title: 'Subtítulo', value: 'h3'},
            {title: 'Cita', value: 'blockquote'},
          ],
          marks: {
            decorators: [
              {title: 'Negrita', value: 'strong'},
              {title: 'Cursiva', value: 'em'},
            ],
          },
        }),
        defineArrayMember({type: 'foto', title: 'Foto'}),
      ],
      description:
        'Escriba el texto y, si quiere, añada fotos entre los párrafos con el botón «+» y eligiendo «Foto».',
      validation: (r) => r.min(1).error('Escriba el contenido de la página.'),
    }),
    fotosField('Fotos de la página (opcional).', 'Galería de fotos', 12),
  ],
  orderings: [{title: 'Orden del menú', name: 'ordenAsc', by: [{field: 'orden', direction: 'asc'}]}],
  preview: {select: {title: 'titulo', subtitle: 'resumen', media: 'fotos.0.imagen'}},
})
