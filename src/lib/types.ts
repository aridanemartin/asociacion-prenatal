export type Foto = {
  url: string;
  alt: string;
};

export type BloqueTexto = {
  _type: 'block';
  _key?: string;
  style?: string;
  listItem?: string;
  level?: number;
  children?: { text?: string; marks?: string[] }[];
};

export type BloqueFoto = {
  _type: 'foto';
  _key?: string;
  url: string;
  alt: string;
};

export type Bloque = BloqueTexto | BloqueFoto;

export type Novedad = {
  id: string;
  etiqueta?: string;
  titulo: string;
  fecha: string;
  resumen: string;
  foto?: Foto;
  enlace?: string;
};

export type Pagina = {
  id: string;
  slug: string;
  titulo: string;
  resumen?: string;
  cuerpo: Bloque[];
  fotos: Foto[];
};

export type Curso = {
  id: string;
  slug: string;
  titulo: string;
  resumen: string;
  presentacion: string;
  aprendizajes: string[];
  modalidad?: string;
  duracion?: string;
  metodologia?: string;
  dirigidoA?: string;
  acreditacion?: string;
  plazas?: number;
  precio?: string;
  fechas?: string;
  emailInscripcion?: string;
  enlaceInscripcion?: string;
  foto?: Foto;
  fotos: Foto[];
  /** URL de la imagen para la vista previa al compartir el enlace (1200×630). */
  imagenCompartir?: string;
  destacado?: boolean;
  orden?: number;
};

export type Miembro = {
  id: string;
  nombre: string;
  cargo?: string;
  grupo?: string;
  bio?: string;
  email?: string;
  foto?: Foto;
  orden?: number;
};

export type Contacto = {
  email?: string;
  telefono?: string;
  direccion?: string;
  horario?: string;
  instagram?: string;
  facebook?: string;
};
