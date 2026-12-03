import type { Actividad } from '../datos/tipos.ts';

export type EstadoActividad = 'ahora' | 'despues' | 'finalizada' | 'sin-fin';

const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

/** Fecha y hora en la zona del teléfono. */
export function momento(fecha: string, hora: string): Date {
  const [a, m, d] = fecha.split('-').map(Number);
  const [h, min] = hora.split(':').map(Number);
  return new Date(a, m - 1, d, h, min);
}

export function claveDia(f: Date): string {
  const dos = (n: number) => String(n).padStart(2, '0');
  return `${f.getFullYear()}-${dos(f.getMonth() + 1)}-${dos(f.getDate())}`;
}

export function estadoActividad(a: Actividad, ahora: Date): EstadoActividad {
  const inicio = momento(a.fecha, a.inicio);
  if (ahora < inicio) return 'despues';
  if (!a.fin) return 'sin-fin';
  const fin = momento(a.fecha, a.fin);
  // Una actividad que termina «antes» de empezar cruza la medianoche.
  if (fin <= inicio) fin.setDate(fin.getDate() + 1);
  return ahora < fin ? 'ahora' : 'finalizada';
}

export function ordenarAgenda(actividades: Actividad[]): Actividad[] {
  return [...actividades].sort(
    (a, b) => a.fecha.localeCompare(b.fecha) || a.inicio.localeCompare(b.inicio) || a.titulo.localeCompare(b.titulo),
  );
}

export function diasDeAgenda(actividades: Actividad[]): string[] {
  return [...new Set(ordenarAgenda(actividades).map((a) => a.fecha))];
}

/** Hoy si tiene actividades; si no, el próximo día; si ya pasó todo, el último. */
export function diaInicial(actividades: Actividad[], ahora: Date): string | undefined {
  const lista = diasDeAgenda(actividades);
  const hoy = claveDia(ahora);
  return lista.find((d) => d >= hoy) ?? lista.at(-1);
}

export function nombreDia(fecha: string): string {
  const f = momento(fecha, '12:00');
  return `${dias[f.getDay()]} ${f.getDate()}`;
}

export function fechaCorta(ms: number): string {
  const f = new Date(ms);
  const dos = (n: number) => String(n).padStart(2, '0');
  return `${f.getDate()} ${meses[f.getMonth()]} · ${dos(f.getHours())}:${dos(f.getMinutes())}`;
}
