import type { Curso } from '../lib/types';

/**
 * Curso de ejemplo que se muestra mientras la asociación no haya publicado
 * ningún curso en el panel. En cuanto exista al menos un curso en Sanity,
 * estos datos dejan de usarse.
 *
 * Para publicar el curso de verdad, cree «Curso de RCP neonatal para
 * profesionales» en /admin → Cursos y formaciones con estos mismos textos.
 */
export const cursosEjemplo: Curso[] = [
  {
    id: 'ejemplo-rcp-neonatal',
    slug: 'rcp-neonatal',
    titulo: 'Curso de RCP neonatal para profesionales',
    resumen:
      'Actualiza tus conocimientos y gana seguridad en la reanimación del recién nacido con práctica real mediante simulación.',
    presentacion:
      'Los primeros minutos de vida son decisivos. Nuestro curso de RCP neonatal está pensado para profesionales que atienden al recién nacido y quieren actualizar sus conocimientos, entrenar sus habilidades y ganar seguridad en la sala de partos y en la atención urgente al neonato.',
    aprendizajes: [
      'Valorar al recién nacido y aplicar el algoritmo de reanimación neonatal vigente.',
      'Realizar ventilación con presión positiva, compresiones torácicas y administración de medicación de calidad.',
      'Manejar la vía aérea y el material necesario para la reanimación.',
      'Trabajar de forma coordinada en equipo y comunicarte de forma eficaz durante la reanimación.',
      'Practicar escenarios clínicos mediante simulación, con retroalimentación directa de los instructores.',
    ],
    modalidad: 'Online y presencial',
    duracion: '10 horas',
    metodologia:
      'La parte práctica se realiza con maniquíes y material de simulación neonatal.',
    dirigidoA:
      'Dirigido a profesionales sanitarios que atienden recién nacidos: pediatras, neonatólogos, matronas, enfermería, anestesistas, obstetras y personal de urgencias y emergencias.',
    acreditacion: 'Al finalizar el curso se entrega una acreditación.',
    plazas: 18,
    // Las fotos reales se suben desde el panel y se guardan como assets de Sanity.
    fotos: [],
    destacado: true,
    orden: 1,
  },
];
