import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Aviso } from '../components/Aviso';
import { Boton } from '../components/Boton';
import { CampoTexto } from '../components/CampoTexto';
import { Marca } from '../components/Marca';
import { Pantalla } from '../components/Pantalla';
import { Texto } from '../components/Texto';
import { repositorio } from '../datos';
import { adminDeMuestra } from '../datos/demo';
import { googleDisponible } from '../datos/google';
import { errorCorreo } from '../logica/validacion';

export default function Ingresar() {
  const [correo, setCorreo] = useState('');
  const [clave, setClave] = useState('');
  const [errores, setErrores] = useState<{ correo?: string; clave?: string }>({});
  const [aviso, setAviso] = useState<{ tono: 'error' | 'exito'; texto: string }>();
  const [ocupado, setOcupado] = useState(false);

  async function ejecutar(tarea: () => Promise<void>, exito?: string) {
    setAviso(undefined);
    setOcupado(true);
    try {
      await tarea();
      if (exito) setAviso({ tono: 'exito', texto: exito });
    } catch (e) {
      setAviso({ tono: 'error', texto: (e as Error).message });
    } finally {
      setOcupado(false);
    }
  }

  function entrar() {
    const nuevos = { correo: errorCorreo(correo), clave: clave ? undefined : 'Escribe tu contraseña.' };
    setErrores(nuevos);
    if (!nuevos.correo && !nuevos.clave) ejecutar(() => repositorio.ingresar(correo, clave));
  }

  function recuperar() {
    const e = errorCorreo(correo);
    setErrores({ correo: e });
    if (!e) ejecutar(() => repositorio.recuperar(correo), 'Si el correo tiene cuenta, recibirás un enlace.');
  }

  return (
    <Pantalla>
      <View style={{ alignItems: 'center' }}>
        <Marca />
      </View>
      <Texto variante="granTitulo" accessibilityRole="header">
        Entra a crear
      </Texto>
      <Texto color="textoSuave">Con tu cuenta ves la agenda, los retos y el mapa.</Texto>
      <CampoTexto etiqueta="Correo" valor={correo} alCambiar={setCorreo} error={errores.correo} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
      <CampoTexto etiqueta="Contraseña" valor={clave} alCambiar={setClave} error={errores.clave} secureTextEntry autoCapitalize="none" autoComplete="current-password" onSubmitEditing={entrar} />
      {aviso && <Aviso tono={aviso.tono} texto={aviso.texto} />}
      <Boton texto="Entrar" alPresionar={entrar} cargando={ocupado} />
      <Boton texto="Crear cuenta" variante="secundario" alPresionar={() => router.push('/registro')} />
      {googleDisponible && repositorio.modo === 'firebase' ? (
        <Boton texto="Continuar con Google" variante="secundario" alPresionar={() => ejecutar(() => repositorio.ingresarConGoogle())} cargando={ocupado} />
      ) : (
        <Boton texto="Continuar con Google · Solo en la app instalada" variante="secundario" deshabilitado />
      )}
      <Boton texto="Olvidé mi contraseña" variante="texto" alPresionar={recuperar} />
      <Boton texto="Política de privacidad" variante="texto" alPresionar={() => router.push('/privacidad')} />
      {repositorio.modo === 'demo' && (
        <Boton
          texto="Entrar como administrador de muestra"
          variante="texto"
          alPresionar={() => ejecutar(() => repositorio.ingresar(adminDeMuestra.correo, adminDeMuestra.clave))}
        />
      )}
    </Pantalla>
  );
}
