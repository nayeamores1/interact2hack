import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

/** Momento ficticio para mostrar la agenda de muestra «en vivo». */
export const momentoSimulado = new Date(2027, 1, 19, 10, 15);

const Contexto = createContext({ ahora: new Date(), simulando: false, alternar: () => {} });

export function ProveedorReloj({ children }: { children: ReactNode }) {
  const [real, setReal] = useState(() => new Date());
  const [simulando, setSimulando] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setReal(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);
  const valor = {
    ahora: simulando ? momentoSimulado : real,
    simulando,
    alternar: () => setSimulando((s) => !s),
  };
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export const useReloj = () => useContext(Contexto);
