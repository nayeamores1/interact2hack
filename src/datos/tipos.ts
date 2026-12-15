export type Categoria = 'diseno' | 'programacion' | 'videojuegos' | 'otra';
export type TipoAliado = 'auspiciante' | 'mentor' | 'juez';

export interface Actividad {
  id: string;
  titulo: string;
  descripcion?: string;
  /** AAAA-MM-DD */
  fecha: string;
  /** HH:MM, 24 horas */
  inicio: string;
  fin?: string;
  sede?: string;
  muestra: boolean;
}

/** Una actividad elegida en Mi ruta. `id` es el de la actividad. */
export interface Guardada {
  id: string;
  /** Sirve para nombrarla si la retiran de la agenda. */
  titulo: string;
  guardadaEn: number;
}

export interface Reto {
  id: string;
  categoria: Categoria;
  titulo: string;
  resumen: string;
  detalle?: string;
  novedades?: string;
  publicado: boolean;
  muestra: boolean;
}

export interface Sede {
  id: string;
  numero: number;
  nombre: string;
  descripcion: string;
  validada: boolean;
  /** Posición en el mapa 3D (E9). Deben estar dentro del campus. */
  lat?: number;
  lng?: number;
}

export interface Anuncio {
  id: string;
  titulo: string;
  texto: string;
  publicadoEn: number;
  urgente: boolean;
  imagenUrl?: string;
}

export interface Aliado {
  id: string;
  tipo: TipoAliado;
  nombre: string;
  descripcion: string;
  especialidad?: string;
  /** Dónde trabaja un mentor o juez, o el rubro de un auspiciante (E8). */
  organizacion?: string;
  /** Sitio web, https (E8). */
  sitioUrl?: string;
  /** Logo de un auspiciante, https. */
  logoUrl?: string;
  /** Foto de un mentor o juez, https y con su autorización (E11, A8). */
  fotoUrl?: string;
  contacto?: string;
  contactoAutorizado: boolean;
  muestra: boolean;
}

export interface Contenidos {
  agenda: Actividad;
  retos: Reto;
  sedes: Sede;
  anuncios: Anuncio;
  aliados: Aliado;
}

export type NombreColeccion = keyof Contenidos;
export const colecciones: NombreColeccion[] = ['agenda', 'retos', 'sedes', 'anuncios', 'aliados'];

export interface Perfil {
  nombre: string;
  correo: string;
  telefono?: string;
}

export interface Sesion {
  uid: string;
  perfil: Perfil;
  esAdmin: boolean;
}

export interface DatosRegistro {
  nombre: string;
  correo: string;
  clave: string;
  telefono?: string;
}
