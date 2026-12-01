import {defineField, defineType} from 'sanity'
import {fotosField} from './foto'

// Un curso o formación que la asociación quiere promocionar.
// Cada curso genera su propia página en /cursos/<direccion>.
export const curso = defineType({
  name: 'curso',
  title: 'Curso o formación',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título del curso',
      type: 'string',
      description: 'Por ejemplo: «Curso de RCP neonatal para profesionales».',
      validation: (r) => r.required().max(100).error('Escriba un título (máximo 100 letras).'),
    }),
    defineField({
      name: 'slug',
      title: 'Dirección del curso',
      type: 'slug',
      description: 'Pulse «Generar» para crearla a partir del título. No la cambie una vez publicado.',
      options: {source: 'titulo', maxLength: 90},
      validation: (r) => r.required().error('Pulse «Generar» para crear la dirección.'),
    }),
    defineField({
      name: 'resumen',
      title: 'Frase corta para las tarjetas',
      type: 'text',
      rows: 3,
      description:
        'Una o dos frases que resuman el curso. Aparece en la lista de cursos y en la portada.',
      validation: (r) => r.required().max(220).error('Escriba una frase (máximo 220 letras).'),
    }),
    defineField({
      name: 'presentacion',
      title: 'Presentación',
      type: 'text',
      rows: 6,
      description: 'Explique a quién va dirigido y por qué merece la pena el curso.',
      validation: (r) => r.required().max(1200).error('Escriba la presentación (máximo 1200 letras).'),
    }),
    defineField({
      name: 'aprendizajes',
      title: '¿Qué aprenderás?',
      type: 'array',
      of: [{type: 'string'}],
      description:
        'Añada un punto por cada cosa que se aprende. Pulse «Añadir elemento» para cada uno.',
    }),
    defineField({
      name: 'modalidad',
      title: 'Modalidad (opcional)',
      type: 'string',
      description: 'Por ejemplo: «Online y presencial».',
    }),
    defineField({
      name: 'duracion',
      title: 'Duración (opcional)',
      type: 'string',
      description: 'Por ejemplo: «10 horas».',
    }),
    defineField({
      name: 'metodologia',
      title: 'Metodología y práctica (opcional)',
      type: 'text',
      rows: 3,
      description:
        'Explique cómo se imparte la parte práctica. Por ejemplo: «La parte práctica se realiza con maniquíes y material de simulación neonatal».',
    }),
    defineField({
      name: 'dirigidoA',
      title: 'Dirigido a (opcional)',
      type: 'text',
      rows: 3,
      description: 'Escriba el perfil de las personas a las que va dirigido.',
    }),
    defineField({
      name: 'acreditacion',
      title: 'Acreditación (opcional)',
      type: 'text',
      rows: 3,
      description: 'Explique qué acreditación o certificado se entrega al terminar.',
    }),
    defineField({
      name: 'plazas',
      title: 'Plazas por curso (opcional)',
      type: 'number',
      description: 'Número máximo de personas. Por ejemplo: 18.',
      validation: (r) => r.integer().positive().error('Escriba un número de plazas.'),
    }),
    defineField({
      name: 'precio',
      title: 'Precio (opcional)',
      type: 'string',
      description: 'Por ejemplo: «60 €» o «Gratuito».',
    }),
    defineField({
      name: 'fechas',
      title: 'Próximas fechas (opcional)',
      type: 'text',
      rows: 3,
      description: 'Escriba las fechas de las próximas convocatorias, una por línea.',
    }),
    defineField({
      name: 'emailInscripcion',
      title: 'Correo para inscribirse (opcional)',
      type: 'string',
      description: 'Si lo deja vacío, se usa el correo de contacto de la asociación.',
      validation: (r) => r.email().error('Escriba un correo electrónico válido.'),
    }),
    defineField({
      name: 'enlaceInscripcion',
      title: 'Enlace de inscripción (opcional)',
      type: 'url',
      description:
        'Dirección completa de un formulario o página de inscripción, empezando por https://. Si no, déjelo vacío.',
      validation: (r) => r.uri({scheme: ['http', 'https']}).error('La dirección debe empezar por https://'),
    }),
    defineField({
      name: 'foto',
      title: 'Imagen o cartel (opcional)',
      type: 'foto',
      description: 'Foto o cartel que acompaña al curso. Si no tiene ninguna, puede dejarlo vacío.',
    }),
    fotosField(
      'Fotos de la práctica o de ediciones anteriores. Se muestran en la página del curso.',
      'Fotos del curso',
      9,
    ),
    defineField({
      name: 'imagenCompartir',
      title: 'Imagen al compartir en redes (opcional)',
      type: 'image',
      fieldset: 'compartir',
      options: {hotspot: true},
      description:
        'Es la foto que aparece en la vista previa cuando alguien comparte el enlace de este curso por WhatsApp, Facebook, LinkedIn, X o correo. No se ve en la página del curso. ' +
        'Se recorta automáticamente en formato apaisado (como una pantalla de televisión), así que elija una foto donde lo importante esté en el centro. ' +
        'Después de subirla, pulse el icono del lápiz (✎) sobre la foto y arrastre el círculo hasta la zona más importante (por ejemplo, las caras): el recorte se hará alrededor de ese punto. ' +
        'Si la deja vacía, se usa la «Imagen o cartel» del curso y, si tampoco hay, la primera de las «Fotos del curso».',
    }),
    defineField({
      name: 'destacado',
      title: 'Mostrar en la portada',
      type: 'boolean',
      description: 'Active esta opción para que el curso aparezca también en la página de inicio.',
      initialValue: true,
    }),
    defineField({
      name: 'orden',
      title: 'Orden en la lista',
      type: 'number',
      description: '1 sale primero. Si lo deja vacío, se ordena por título.',
    }),
  ],
  fieldsets: [
    {
      name: 'compartir',
      title: 'Compartir en redes sociales',
      description:
        'Cómo se ve el curso cuando alguien envía su enlace. Los cambios pueden tardar unos días en verse en WhatsApp o Facebook, porque guardan la vista previa antigua.',
      options: {collapsible: true, collapsed: false},
    },
  ],
  orderings: [
    {
      title: 'Orden de la lista',
      name: 'ordenAsc',
      by: [
        {field: 'orden', direction: 'asc'},
        {field: 'titulo', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {title: 'titulo', subtitle: 'modalidad', media: 'foto.imagen'},
  },
})
