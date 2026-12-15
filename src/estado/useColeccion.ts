import { repositorio } from '../datos';
import type { Contenidos, NombreColeccion } from '../datos/tipos';
import { useSesionActiva } from './sesion';
import { useLectura } from './useLectura';

/** Cómo se nombra cada colección en los mensajes de error. */
const nombres: Record<NombreColeccion, string> = {
  agenda: 'la agenda',
  retos: 'los retos',
  sedes: 'el mapa',
  anuncios: 'los anuncios',
  aliados: 'los aliados y mentores',
};

export function useColeccion<C extends NombreColeccion>(coleccion: C) {
  const esAdmin = useSesionActiva()?.esAdmin ?? false;
  return useLectura<Contenidos[C]>(`${coleccion}:${esAdmin}`, (alCambiar, alFallar) =>
    repositorio.observar(coleccion, esAdmin, alCambiar, alFallar),
    nombres[coleccion],
  );
}
