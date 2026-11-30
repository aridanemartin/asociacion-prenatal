import {defineField, defineType} from 'sanity'

// Una foto con su descripción. Se reutiliza en todas las secciones.
export const foto = defineType({
  name: 'foto',
  title: 'Foto',
  type: 'object',
  fields: [
    defineField({
      name: 'imagen',
      title: 'Foto',
      type: 'image',
      options: {hotspot: true},
      description:
        'Pulse «Subir» y elija la foto de su ordenador, o arrastre la foto hasta este recuadro. Mejor en formato WebP: pesa menos y se ve igual.',
      validation: (r) => r.required().error('Falta la foto. Pulse «Subir» y elíjala.'),
    }),
    defineField({
      name: 'descripcion',
      title: '¿Qué se ve en la foto?',
      type: 'string',
      description:
        'Escriba una frase corta. Por ejemplo: «Taller de porteo en la sede». Sirve para las personas que no pueden ver la imagen.',
      validation: (r) =>
        r.required().max(140).error('Escriba una frase corta (máximo 140 letras) que explique qué se ve en la foto.'),
    }),
  ],
  preview: {select: {title: 'descripcion', media: 'imagen'}},
})

// Lista de fotos que se puede añadir a cualquier página.
export const fotosField = (description: string, title = 'Fotos', max?: number) =>
  defineField({
    name: 'fotos',
    title,
    type: 'array',
    of: [{type: 'foto'}],
    validation: (r) => (max ? r.max(max).error(`Solo se pueden subir ${max} fotos. Elimine alguna para poder publicar.`) : r),
    description: `${description}${max ? ` Máximo ${max} fotos.` : ''} Pulse «Añadir elemento» para cada foto nueva.`,
  })
