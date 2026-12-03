import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { repositorio } from '../datos';
import type { Sesion } from '../datos/tipos';

/** undefined = comprobando; null = sin sesión. */
const Contexto = createContext<Sesion | null | undefined>(undefined);

export function ProveedorSesion({ children }: { children: ReactNode }) {
  const [sesion, setSesion] = useState<Sesion | null | undefined>(undefined);
  useEffect(() => repositorio.observarSesion(setSesion), []);
  return <Contexto.Provider value={sesion}>{children}</Contexto.Provider>;
}

export const useSesion = () => useContext(Contexto);

/** Solo para pantallas protegidas. */
export function useSesionActiva(): Sesion | null {
  return useContext(Contexto) ?? null;
}
