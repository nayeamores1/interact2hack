import { repositorio } from '../datos';
import type { Contenidos, NombreColeccion } from '../datos/tipos';
import { useSesionActiva } from './sesion';
import { useLectura } from './useLectura';

export function useColeccion<C extends NombreColeccion>(coleccion: C) {
  const esAdmin = useSesionActiva()?.esAdmin ?? false;
  return useLectura<Contenidos[C]>(`${coleccion}:${esAdmin}`, (alCambiar, alFallar) =>
    repositorio.observar(coleccion, esAdmin, alCambiar, alFallar),
  );
}
