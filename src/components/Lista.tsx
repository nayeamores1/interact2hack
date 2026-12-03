import type { ReactNode } from 'react';
import { Aviso } from './Aviso';
import { EstadoPantalla } from './EstadoPantalla';

interface Props<T> {
  datos: T[] | undefined;
  error?: string;
  desactualizado?: boolean;
  reintentar: () => void;
  vacio: string;
  accionVacio?: { texto: string; alPresionar: () => void };
  children: (datos: T[]) => ReactNode;
}

/** Resuelve cargando, error, vacío y sin conexión de cualquier colección. */
export function Lista<T>({ datos, error, desactualizado, reintentar, vacio, accionVacio, children }: Props<T>) {
  const accion = { texto: 'Reintentar', alPresionar: reintentar };
  if (!datos) {
    return error ? <EstadoPantalla tipo="error" mensaje={error} accion={accion} /> : <EstadoPantalla tipo="cargando" mensaje="Cargando…" />;
  }
  return (
    <>
      {desactualizado && <Aviso texto="Sin conexión: esto puede estar desactualizado." />}
      {error && <Aviso tono="error" texto={error} />}
      {datos.length === 0 ? <EstadoPantalla tipo="vacio" mensaje={vacio} accion={accionVacio} /> : children(datos)}
    </>
  );
}
