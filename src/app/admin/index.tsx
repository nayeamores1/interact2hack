import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Aviso } from '../../components/Aviso';
import { Boton } from '../../components/Boton';
import { Pantalla } from '../../components/Pantalla';
import { Seccion } from '../../components/Seccion';
import { Texto } from '../../components/Texto';
import { repositorio } from '../../datos';
import { colecciones } from '../../datos/tipos';
import { formularios } from '../../logica/formularios';

export default function Administrar() {
  const [total, setTotal] = useState<number>();
  const [error, setError] = useState<string>();

  const contar = useCallback(() => {
    setError(undefined);
    repositorio.contarCuentas().then(setTotal, (e: Error) => setError(e.message));
  }, []);
  useEffect(contar, [contar]);

  return (
    <Pantalla titulo="Administrar" sobretitulo="Solo cuenta administradora" volver>
      <Seccion titulo="Cuentas registradas">
        <Texto variante="granTitulo" color="lima" accessibilityLabel={total === undefined ? 'Total de cuentas sin dato' : `${total} ${total === 1 ? 'cuenta' : 'cuentas'}`}>
          {total ?? '—'}
        </Texto>
        <Texto variante="nota" color="textoSuave">
          Cuenta registros de la app. No son inscritos ni asistentes.
        </Texto>
        {error && <Aviso tono="error" texto={error} />}
        <Boton texto="Actualizar total" variante="texto" alPresionar={contar} />
      </Seccion>
      <Seccion titulo="Contenido">
        {colecciones.map((c) => (
          <Boton key={c} texto={formularios[c].titulo} variante="secundario" alPresionar={() => router.push({ pathname: '/admin/[coleccion]', params: { coleccion: c } })} />
        ))}
      </Seccion>
    </Pantalla>
  );
}
