import { useCallback, useEffect, useState } from 'react';
import { repositorio } from '../datos';
import type { Contenidos, NombreColeccion } from '../datos/tipos';
import { useSesionActiva } from './sesion';

const espera = 10_000;

export function useColeccion<C extends NombreColeccion>(coleccion: C) {
  const esAdmin = useSesionActiva()?.esAdmin ?? false;
  const [datos, setDatos] = useState<Contenidos[C][] | undefined>(undefined);
  const [desactualizado, setDesactualizado] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    setError(undefined);
    let llego = false;
    const reloj = setTimeout(() => {
      if (!llego) setError('No hay respuesta. Revisa tu conexión y reintenta.');
    }, espera);
    const cancelar = repositorio.observar(
      coleccion,
      esAdmin,
      (lectura) => {
        llego = true;
        setDatos(lectura.datos);
        setDesactualizado(lectura.desactualizado);
        setError(undefined);
      },
      (e) => {
        llego = true;
        setError(e.message);
      },
    );
    return () => {
      clearTimeout(reloj);
      cancelar();
    };
  }, [coleccion, esAdmin, intento]);

  const reintentar = useCallback(() => setIntento((n) => n + 1), []);
  return { datos, desactualizado, error, cargando: datos === undefined && !error, reintentar };
}
