import { useCallback, useEffect, useState } from 'react';
import type { Cancelar, Lectura } from '../datos/repositorio';

const espera = 10_000;

type Observar<T> = (alCambiar: (lectura: Lectura<T>) => void, alFallar: (error: Error) => void) => Cancelar;

interface Estado<T> {
  /** La clave con la que se leyó. */
  clave: string;
  datos?: T[];
  desactualizado: boolean;
  error?: string;
}

const sinLeer = <T>(clave: string): Estado<T> => ({ clave, desactualizado: false });

/** Suscripción con espera máxima y reintento. `clave` identifica qué se está leyendo. */
export function useLectura<T>(clave: string, observar: Observar<T>) {
  const [estado, setEstado] = useState<Estado<T>>(() => sinLeer(clave));
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const anotar = (cambio: Partial<Estado<T>>) =>
      setEstado((previo) => ({ ...(previo.clave === clave ? previo : sinLeer<T>(clave)), ...cambio }));
    anotar({ error: undefined });
    let llego = false;
    const reloj = setTimeout(() => {
      if (!llego) anotar({ error: 'No hay respuesta. Revisa tu conexión y reintenta.' });
    }, espera);
    const cancelar = observar(
      (lectura) => {
        llego = true;
        anotar({ datos: lectura.datos, desactualizado: lectura.desactualizado, error: undefined });
      },
      (e) => {
        llego = true;
        anotar({ error: e.message });
      },
    );
    return () => {
      clearTimeout(reloj);
      cancelar();
    };
    // `observar` cambia en cada render; la suscripción depende solo de `clave`.
  }, [clave, intento]);

  // Lo leído con otra clave (por ejemplo, otra cuenta) nunca se muestra.
  const { datos, desactualizado, error } = estado.clave === clave ? estado : sinLeer<T>(clave);
  const reintentar = useCallback(() => setIntento((n) => n + 1), []);
  return { datos, desactualizado, error, cargando: datos === undefined && !error, reintentar };
}
