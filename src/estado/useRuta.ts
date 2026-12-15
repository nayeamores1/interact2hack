import { useState } from 'react';
import { repositorio } from '../datos';
import type { Actividad, Guardada } from '../datos/tipos';
import { useSesionActiva } from './sesion';
import { useLectura } from './useLectura';

/** La selección privada de la cuenta activa. */
export function useRuta() {
  const uid = useSesionActiva()?.uid ?? '';
  const lectura = useLectura<Guardada>(`ruta:${uid}`, (alCambiar, alFallar) =>
    uid ? repositorio.observarRuta(uid, alCambiar, alFallar) : () => undefined,
    'tu ruta',
  );
  const [errorAccion, setErrorAccion] = useState<string>();
  const ids = new Set(lectura.datos?.map((g) => g.id));

  // No se espera la respuesta: sin red, la lista ya refleja el cambio local.
  const hacer = (tarea: Promise<void>) => {
    setErrorAccion(undefined);
    tarea.catch((e: Error) => setErrorAccion(e.message));
  };
  const quitar = (id: string) => hacer(repositorio.quitarDeRuta(uid, id));
  const alternar = (a: Actividad) => (ids.has(a.id) ? quitar(a.id) : hacer(repositorio.guardarEnRuta(uid, a)));

  return { ...lectura, ids, quitar, alternar, errorAccion };
}
