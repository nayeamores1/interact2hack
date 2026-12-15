/** Campos editables por colección. Los usa el editor del administrador. */
import type { Contenidos, NombreColeccion } from '../datos/tipos.ts';
import { sinVacios } from './validacion.ts';

export type TipoCampo = 'texto' | 'multilinea' | 'opciones' | 'sede' | 'interruptor' | 'numero' | 'fecha' | 'hora' | 'enlace' | 'latitud' | 'longitud';

/** E9: zona del campus USFQ Cumbayá donde se aceptan las sedes (igual que en firestore.rules). */
export const limitesCampus = { lat: [-0.2, -0.194], lng: [-78.44, -78.432] } as const;

export interface Campo {
  nombre: string;
  etiqueta: string;
  tipo: TipoCampo;
  obligatorio?: boolean;
  ayuda?: string;
  opciones?: { valor: string; etiqueta: string }[];
}

export type Valores = Record<string, string | boolean>;

export const etiquetaCategoria = {
  diseno: 'Diseño',
  programacion: 'Programación',
  videojuegos: 'Videojuegos',
  otra: 'Otra',
} as const;

export const etiquetaTipo = { auspiciante: 'Auspiciante', mentor: 'Mentor', juez: 'Juez' } as const;

const opciones = (mapa: Record<string, string>) => Object.entries(mapa).map(([valor, etiqueta]) => ({ valor, etiqueta }));
const muestra: Campo = { nombre: 'muestra', etiqueta: 'Es contenido de muestra', tipo: 'interruptor' };

export const formularios: Record<NombreColeccion, { titulo: string; singular: string; campos: Campo[] }> = {
  agenda: {
    titulo: 'Agenda',
    singular: 'actividad',
    campos: [
      { nombre: 'titulo', etiqueta: 'Título', tipo: 'texto', obligatorio: true },
      { nombre: 'fecha', etiqueta: 'Fecha', tipo: 'fecha', obligatorio: true, ayuda: 'AAAA-MM-DD' },
      { nombre: 'inicio', etiqueta: 'Hora de inicio', tipo: 'hora', obligatorio: true, ayuda: 'HH:MM, 24 horas' },
      { nombre: 'fin', etiqueta: 'Hora de fin (opcional)', tipo: 'hora', ayuda: 'HH:MM' },
      { nombre: 'sede', etiqueta: 'Sede (opcional)', tipo: 'sede' },
      { nombre: 'descripcion', etiqueta: 'Descripción (opcional)', tipo: 'multilinea' },
      muestra,
    ],
  },
  retos: {
    titulo: 'Retos',
    singular: 'reto',
    campos: [
      { nombre: 'categoria', etiqueta: 'Categoría', tipo: 'opciones', obligatorio: true, opciones: opciones(etiquetaCategoria) },
      { nombre: 'titulo', etiqueta: 'Título', tipo: 'texto', obligatorio: true },
      { nombre: 'resumen', etiqueta: 'Resumen', tipo: 'multilinea', obligatorio: true },
      { nombre: 'detalle', etiqueta: 'Información general (opcional)', tipo: 'multilinea' },
      { nombre: 'novedades', etiqueta: 'Novedades (opcional)', tipo: 'multilinea' },
      { nombre: 'publicado', etiqueta: 'Publicado', tipo: 'interruptor' },
      muestra,
    ],
  },
  sedes: {
    titulo: 'Sedes del mapa',
    singular: 'sede',
    campos: [
      { nombre: 'numero', etiqueta: 'Número en el mapa', tipo: 'numero', obligatorio: true },
      { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'texto', obligatorio: true },
      { nombre: 'descripcion', etiqueta: 'Cómo reconocerla', tipo: 'multilinea', obligatorio: true },
      { nombre: 'validada', etiqueta: 'Validada por logística', tipo: 'interruptor' },
      { nombre: 'lat', etiqueta: 'Latitud en el mapa (opcional)', tipo: 'latitud', ayuda: 'Por ejemplo −0.196410. Búscala en OpenStreetMap o Google Maps.' },
      { nombre: 'lng', etiqueta: 'Longitud en el mapa (opcional)', tipo: 'longitud', ayuda: 'Por ejemplo −78.435337.' },
    ],
  },
  anuncios: {
    titulo: 'Anuncios',
    singular: 'anuncio',
    campos: [
      { nombre: 'titulo', etiqueta: 'Título', tipo: 'texto', obligatorio: true },
      { nombre: 'texto', etiqueta: 'Mensaje', tipo: 'multilinea', obligatorio: true },
      { nombre: 'urgente', etiqueta: 'Urgente', tipo: 'interruptor' },
      { nombre: 'imagenUrl', etiqueta: 'Enlace de una imagen (opcional)', tipo: 'enlace', ayuda: 'Debe empezar con https://' },
    ],
  },
  aliados: {
    titulo: 'Aliados: mentores, jueces y auspiciantes',
    singular: 'ficha',
    campos: [
      { nombre: 'tipo', etiqueta: 'Tipo', tipo: 'opciones', obligatorio: true, opciones: opciones(etiquetaTipo) },
      { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'texto', obligatorio: true },
      { nombre: 'descripcion', etiqueta: 'Descripción', tipo: 'multilinea', obligatorio: true },
      { nombre: 'especialidad', etiqueta: 'Especialidad (obligatoria en mentores)', tipo: 'texto' },
      { nombre: 'organizacion', etiqueta: 'Organización o rubro (opcional)', tipo: 'texto' },
      { nombre: 'sitioUrl', etiqueta: 'Sitio web (opcional)', tipo: 'enlace', ayuda: 'Debe empezar con https://' },
      { nombre: 'fotoUrl', etiqueta: 'Enlace de la foto (mentores y jueces, opcional)', tipo: 'enlace', ayuda: 'Debe empezar con https://. Solo con autorización de la persona.' },
      { nombre: 'logoUrl', etiqueta: 'Enlace del logo (auspiciantes, opcional)', tipo: 'enlace', ayuda: 'Debe empezar con https://' },
      { nombre: 'contactoAutorizado', etiqueta: 'La persona autoriza publicar su contacto', tipo: 'interruptor' },
      { nombre: 'contacto', etiqueta: 'Contacto (solo con autorización)', tipo: 'texto' },
      muestra,
    ],
  },
};

export function valoresIniciales(coleccion: NombreColeccion, item?: object): Valores {
  const origen = (item ?? {}) as Record<string, unknown>;
  return Object.fromEntries(
    formularios[coleccion].campos.map((c) => {
      const v = origen[c.nombre];
      if (c.tipo === 'interruptor') return [c.nombre, v === true];
      return [c.nombre, v === undefined ? '' : String(v)];
    }),
  );
}

function fechaReal(v: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const [a, m, d] = v.split('-').map(Number);
  const f = new Date(a, m - 1, d);
  return f.getFullYear() === a && f.getMonth() === m - 1 && f.getDate() === d;
}

/** Limpia y valida. Devuelve el documento listo para guardar, sin `id`. */
export function validarContenido<C extends NombreColeccion>(coleccion: C, valores: Valores, publicadoEn = Date.now()) {
  const errores: Record<string, string> = {};
  const item: Record<string, unknown> = {};

  for (const c of formularios[coleccion].campos) {
    if (c.tipo === 'interruptor') {
      item[c.nombre] = valores[c.nombre] === true;
      continue;
    }
    const v = String(valores[c.nombre] ?? '').trim();
    if (!v) {
      if (c.obligatorio) errores[c.nombre] = 'Completa este campo.';
      continue;
    }
    if (c.tipo === 'fecha' && !fechaReal(v)) errores[c.nombre] = 'Usa una fecha real: AAAA-MM-DD.';
    if (c.tipo === 'hora' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(v)) errores[c.nombre] = 'Usa la hora como 09:30.';
    if (c.tipo === 'enlace' && !/^https:\/\/\S+$/.test(v)) errores[c.nombre] = 'El enlace debe empezar con https://';
    if (c.tipo === 'numero' && !/^[1-9]\d?$/.test(v)) errores[c.nombre] = 'Usa un número del 1 al 99.';
    if (c.tipo === 'latitud' || c.tipo === 'longitud') {
      const [min, max] = limitesCampus[c.tipo === 'latitud' ? 'lat' : 'lng'];
      const n = Number(v.replace('−', '-'));
      if (!/^[-−]?\d+(\.\d+)?$/.test(v) || !(n > min && n < max)) errores[c.nombre] = 'Usa una coordenada dentro del campus USFQ.';
    }
    if (c.opciones && !c.opciones.some((o) => o.valor === v)) errores[c.nombre] = 'Elige una opción.';
    const limite = c.tipo === 'multilinea' ? 2000 : c.tipo === 'enlace' ? 500 : 120;
    if (v.length > limite) errores[c.nombre] = `Usa ${limite} caracteres o menos.`;
    item[c.nombre] = c.tipo === 'numero' || c.tipo === 'latitud' || c.tipo === 'longitud' ? Number(v.replace('−', '-')) : v;
  }

  if (coleccion === 'agenda' && item.fin && item.fin === item.inicio) errores.fin = 'El fin no puede ser igual al inicio.';
  if (coleccion === 'aliados') {
    if (item.tipo === 'mentor' && !item.especialidad) errores.especialidad = 'Un mentor necesita especialidad.';
    // D10: sin autorización no se guarda el contacto.
    if (item.contactoAutorizado !== true) delete item.contacto;
  }
  if (coleccion === 'anuncios') item.publicadoEn = publicadoEn;

  return {
    item: sinVacios(item) as unknown as Omit<Contenidos[C], 'id'>,
    errores,
    valido: Object.keys(errores).length === 0,
  };
}
