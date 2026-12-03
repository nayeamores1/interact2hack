import { router } from 'expo-router';
import { useState } from 'react';
import { Aviso } from '../components/Aviso';
import { Boton } from '../components/Boton';
import { CampoTexto } from '../components/CampoTexto';
import { Pantalla } from '../components/Pantalla';
import { Texto } from '../components/Texto';
import { repositorio } from '../datos';
import type { Sesion } from '../datos/tipos';
import { useSesionActiva } from '../estado/sesion';
import { errorNombre, errorTelefono } from '../logica/validacion';

export default function Perfil() {
  const sesion = useSesionActiva();
  return (
    <Pantalla titulo="Mi perfil" sobretitulo="Solo tú puedes verlo" volver>
      {sesion && <Formulario key={sesion.uid} sesion={sesion} />}
    </Pantalla>
  );
}

function Formulario({ sesion }: { sesion: Sesion }) {
  const [nombre, setNombre] = useState(sesion.perfil.nombre);
  const [telefono, setTelefono] = useState(sesion.perfil.telefono ?? '');
  const [errores, setErrores] = useState<{ nombre?: string; telefono?: string }>({});
  const [aviso, setAviso] = useState<{ tono: 'error' | 'exito'; texto: string }>();
  const [ocupado, setOcupado] = useState(false);

  async function guardar() {
    const nuevos = { nombre: errorNombre(nombre), telefono: errorTelefono(telefono) };
    setErrores(nuevos);
    setAviso(undefined);
    if (nuevos.nombre || nuevos.telefono) return;
    setOcupado(true);
    try {
      await repositorio.guardarPerfil(sesion, { nombre: nombre.trim(), telefono: telefono.trim() });
      setAviso({ tono: 'exito', texto: 'Cambios guardados.' });
    } catch (e) {
      setAviso({ tono: 'error', texto: (e as Error).message });
    } finally {
      setOcupado(false);
    }
  }

  return (
    <>
      <Texto variante="etiqueta">Correo</Texto>
      <Texto selectable>{sesion.perfil.correo}</Texto>
      <CampoTexto etiqueta="Nombre" valor={nombre} alCambiar={setNombre} error={errores.nombre} />
      <CampoTexto etiqueta="Teléfono (opcional)" valor={telefono} alCambiar={setTelefono} error={errores.telefono} keyboardType="phone-pad" />
      {aviso && <Aviso tono={aviso.tono} texto={aviso.texto} />}
      <Boton texto="Guardar cambios" alPresionar={guardar} cargando={ocupado} />
      <Boton texto="Política de privacidad" variante="texto" alPresionar={() => router.push('/privacidad')} />
      <Boton texto="Cerrar sesión" variante="secundario" alPresionar={() => repositorio.salir()} />
    </>
  );
}
