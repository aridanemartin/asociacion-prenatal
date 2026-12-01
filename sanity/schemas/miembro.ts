import {defineField, defineType} from 'sanity'

// Una persona que forma parte de la asociación. Se añaden o se quitan
// desde el panel: crear una ficha para añadir, borrarla para quitar.
export const miembro = defineType({
  name: 'miembro',
  title: 'Miembro de la asociación',
  type: 'document',
  fields: [
    defineField({
      name: 'nombre',
      title: 'Nombre y apellidos',
      type: 'string',
      validation: (r) => r.required().max(80).error('Escriba el nombre (máximo 80 letras).'),
    }),
    defineField({
      name: 'cargo',
      title: 'Cargo o papel (opcional)',
      type: 'string',
      description: 'Por ejemplo: «Presidenta», «Matrona» o «Voluntaria».',
      validation: (r) => r.max(60).error('El cargo no puede pasar de 60 letras.'),
    }),
    defineField({
      name: 'grupo',
      title: 'Grupo dentro de la asociación (opcional)',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          {title: 'Junta directiva', value: 'Junta directiva'},
          {title: 'Equipo técnico', value: 'Equipo técnico'},
          {title: 'Voluntariado', value: 'Voluntariado'},
          {title: 'Socio o socia', value: 'Socio o socia'},
        ],
      },
      description: 'Ayuda a ordenar visualmente la lista de miembros en la web.',
    }),
    defineField({
      name: 'bio',
      title: 'Presentación (opcional)',
      type: 'text',
      rows: 4,
      description: 'Dos o tres frases sobre su experiencia o su papel en la asociación.',
      validation: (r) => r.max(400).error('La presentación no puede pasar de 400 letras.'),
    }),
    defineField({
      name: 'foto',
      title: 'Foto (opcional)',
      type: 'foto',
      description: 'Retrato o foto de la persona. Si no tiene, puede dejarlo vacío.',
    }),
    defineField({
      name: 'email',
      title: 'Correo de contacto (opcional)',
      type: 'string',
      description:
        'Solo si quiere que las familias puedan escribirle directamente. Se publica en la web.',
      validation: (r) => r.email().error('Escriba un correo electrónico válido.'),
    }),
    defineField({
      name: 'orden',
      title: 'Orden en la lista',
      type: 'number',
      description: '1 sale primero. Si lo deja vacío, se ordena por nombre.',
    }),
  ],
  orderings: [
    {
      title: 'Orden de la lista',
      name: 'ordenAsc',
      by: [
        {field: 'orden', direction: 'asc'},
        {field: 'nombre', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {title: 'nombre', subtitle: 'cargo', media: 'foto.imagen'},
  },
})
