import {defineField, defineType} from 'sanity'

// Datos de contacto de la asociación. Solo existe una ficha: no se crea ni se borra.
export const contacto = defineType({
  name: 'contacto',
  title: 'Datos de contacto',
  type: 'document',
  fields: [
    defineField({
      name: 'email',
      title: 'Correo electrónico',
      type: 'string',
      description: 'El correo al que quieren que les escriban las familias. Por ejemplo: info@asociacionprenatal.org',
      validation: (r) => r.required().email().error('Escriba un correo electrónico válido.'),
    }),
    defineField({
      name: 'telefono',
      title: 'Teléfono (opcional)',
      type: 'string',
      description: 'Escriba el número tal como quiere que aparezca. Por ejemplo: 613 11 85 29.',
    }),
    defineField({
      name: 'direccion',
      title: 'Dónde estamos (opcional)',
      type: 'string',
      description: 'Calle, número y localidad. Por ejemplo: «Calle Mayor 4, Las Palmas de Gran Canaria».',
    }),
    defineField({
      name: 'horario',
      title: 'Horario de atención (opcional)',
      type: 'text',
      rows: 4,
      description: 'Escriba los días y las horas, uno por línea. Por ejemplo: «Martes de 17:00 a 19:00».',
    }),
    defineField({
      name: 'instagram',
      title: 'Instagram (opcional)',
      type: 'url',
      description: 'Dirección completa del perfil, empezando por https://.',
      validation: (r) => r.uri({scheme: ['http', 'https']}).error('La dirección debe empezar por https://'),
    }),
    defineField({
      name: 'facebook',
      title: 'Facebook (opcional)',
      type: 'url',
      description: 'Dirección completa de la página, empezando por https://.',
      validation: (r) => r.uri({scheme: ['http', 'https']}).error('La dirección debe empezar por https://'),
    }),
  ],
  preview: {
    select: {title: 'email', subtitle: 'telefono'},
    prepare: ({title, subtitle}) => ({title: title ?? 'Datos de contacto', subtitle}),
  },
})
