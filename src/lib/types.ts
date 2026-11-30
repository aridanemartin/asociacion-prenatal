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

export type Contacto = {
  email?: string;
  telefono?: string;
  direccion?: string;
  horario?: string;
  instagram?: string;
  facebook?: string;
};
