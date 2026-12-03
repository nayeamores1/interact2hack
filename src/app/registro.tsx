import { router } from 'expo-router';
import { useState } from 'react';
import { Aviso } from '../components/Aviso';
import { Boton } from '../components/Boton';
import { CampoTexto } from '../components/CampoTexto';
import { Pantalla } from '../components/Pantalla';
import { Texto } from '../components/Texto';
import { repositorio } from '../datos';
import type { DatosRegistro } from '../datos/tipos';
import { validarRegistro, type Errores } from '../logica/validacion';

export default function Registro() {
  const [valores, setValores] = useState({ nombre: '', correo: '', clave: '', telefono: '' });
  const [errores, setErrores] = useState<Errores<DatosRegistro>>({});
  const [fallo, setFallo] = useState<string>();
  const [ocupado, setOcupado] = useState(false);
  const cambiar = (campo: keyof typeof valores) => (v: string) => setValores((a) => ({ ...a, [campo]: v }));

  async function crear() {
    const r = validarRegistro(valores);
    setErrores(r.errores);
    setFallo(undefined);
    if (!r.valido) return;
    setOcupado(true);
    try {
      await repositorio.registrar(r.datos);
    } catch (e) {
      setFallo((e as Error).message);
      setOcupado(false);
    }
  }

  return (
    <Pantalla titulo="Crear cuenta" sobretitulo="Abierta a todo el público" volver>
      <Texto color="textoSuave">No necesitas estar inscrito en el hackatón.</Texto>
      <CampoTexto etiqueta="Nombre" valor={valores.nombre} alCambiar={cambiar('nombre')} error={errores.nombre} autoComplete="name" />
      <CampoTexto etiqueta="Correo" valor={valores.correo} alCambiar={cambiar('correo')} error={errores.correo} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
      <CampoTexto etiqueta="Teléfono (opcional)" valor={valores.telefono} alCambiar={cambiar('telefono')} error={errores.telefono} keyboardType="phone-pad" autoComplete="tel" />
      <CampoTexto etiqueta="Contraseña" valor={valores.clave} alCambiar={cambiar('clave')} error={errores.clave} ayuda="8 caracteres o más." secureTextEntry autoCapitalize="none" autoComplete="new-password" />
      {fallo && <Aviso tono="error" texto={fallo} />}
      <Boton texto="Crear cuenta" alPresionar={crear} cargando={ocupado} />
      <Boton texto="Política de privacidad" variante="texto" alPresionar={() => router.push('/privacidad')} />
    </Pantalla>
  );
}
