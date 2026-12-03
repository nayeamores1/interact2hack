/** Mi ruta: reglas E1–E6 sin interfaz. */
import type { Actividad, Guardada } from '../datos/tipos.ts';
import { momento, ordenarAgenda } from './tiempo.ts';

export interface Cruce {
  con: Actividad;
  /** HH:MM del tramo compartido. */
  desde: string;
  hasta: string;
}

const esFecha = (v?: string) => !!v && /^\d{4}-\d{2}-\d{2}$/.test(v);
const esHora = (v?: string): v is string => !!v && /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const hora = (f: Date) => `${String(f.getHours()).padStart(2, '0')}:${String(f.getMinutes()).padStart(2, '0')}`;

/** E4: sin fecha, inicio o fin no hay intervalo. No se inventan horas. */
export function intervalo(a: Actividad): [Date, Date] | undefined {
  if (!esFecha(a.fecha) || !esHora(a.inicio) || !esHora(a.fin) || a.fin === a.inicio) return undefined;
  const inicio = momento(a.fecha, a.inicio);
  const fin = momento(a.fecha, a.fin);
  // Un fin anterior al inicio termina al día siguiente.
  if (fin < inicio) fin.setDate(fin.getDate() + 1);
  return [inicio, fin];
}

/** E3: hay cruce si inicio A < fin B e inicio B < fin A. Devuelve los cruces de cada actividad. */
export function buscarCruces(actividades: Actividad[]): Record<string, Cruce[]> {
  const cruces: Record<string, Cruce[]> = {};
  const conHorario = ordenarAgenda(actividades).flatMap((a) => {
    const i = intervalo(a);
    return i ? [{ a, inicio: i[0], fin: i[1] }] : [];
  });
  conHorario.forEach((x, n) => {
    for (const y of conHorario.slice(n + 1)) {
      if (!(x.inicio < y.fin && y.inicio < x.fin)) continue;
      const desde = hora(x.inicio > y.inicio ? x.inicio : y.inicio);
      const hasta = hora(x.fin < y.fin ? x.fin : y.fin);
      (cruces[x.a.id] ??= []).push({ con: y.a, desde, hasta });
      (cruces[y.a.id] ??= []).push({ con: x.a, desde, hasta });
    }
  });
  return cruces;
}

export const textoCruce = (c: Cruce) => `Cruce de horario con «${c.con.titulo}», de ${c.desde} a ${c.hasta}. Puedes mantener ambas.`;

/** E2 y E5: lo guardado según la agenda publicada ahora. Lo que ya no existe queda como retirado. */
export function armarRuta(guardadas: Guardada[], agenda: Actividad[]) {
  const ids = new Set(guardadas.map((g) => g.id));
  const publicadas = new Set(agenda.map((a) => a.id));
  return {
    vigentes: ordenarAgenda(agenda.filter((a) => ids.has(a.id))),
    retiradas: guardadas.filter((g) => !publicadas.has(g.id)).sort((a, b) => a.guardadaEn - b.guardadaEn),
  };
}
