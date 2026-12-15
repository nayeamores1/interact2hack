import { useFonts } from 'expo-font';
import { DarkTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { EstadoPantalla } from '../components/EstadoPantalla';
import { Portada } from '../components/Portada';
import { ProveedorReloj } from '../estado/reloj';
import { ProveedorSesion, useSesion } from '../estado/sesion';
import { colores } from '../tema';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

const tema = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colores.fondo, card: colores.fondo, primary: colores.morado, text: colores.texto, border: colores.borde },
};

export default function Raiz() {
  const [listas, error] = useFonts({
    BigShouldersDisplay_900Black: require('../../assets/fuentes/BigShouldersDisplay_900Black.ttf'),
    BigShouldersDisplay_700Bold: require('../../assets/fuentes/BigShouldersDisplay_700Bold.ttf'),
    Sora_400Regular: require('../../assets/fuentes/Sora_400Regular.ttf'),
    Sora_600SemiBold: require('../../assets/fuentes/Sora_600SemiBold.ttf'),
  });
  const preparado = listas || !!error;

  useEffect(() => {
    if (preparado) SplashScreen.hideAsync().catch(() => undefined);
  }, [preparado]);

  if (!preparado) return null;
  return (
    <SafeAreaProvider>
      <ThemeProvider value={tema}>
        <ProveedorSesion>
          <ProveedorReloj>
            <StatusBar style="light" />
            <Navegacion />
          </ProveedorReloj>
        </ProveedorSesion>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function Navegacion() {
  const sesion = useSesion();
  const [portada, setPortada] = useState(true);

  if (portada) return <Portada alTerminar={() => setPortada(false)} />;
  if (sesion === undefined) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colores.fondo }}>
        <EstadoPantalla tipo="cargando" mensaje="Abriendo tu sesión…" />
      </View>
    );
  }
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colores.fondo } }}>
      <Stack.Protected guard={sesion !== null}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="reto/[id]" />
        <Stack.Screen name="anuncios" />
        <Stack.Screen name="mentores" />
        <Stack.Screen name="auspiciantes" />
        <Stack.Screen name="aliado/[id]" />
        <Stack.Screen name="perfil" />
      </Stack.Protected>
      <Stack.Protected guard={sesion?.esAdmin === true}>
        <Stack.Screen name="admin/index" />
        <Stack.Screen name="admin/[coleccion]" />
      </Stack.Protected>
      <Stack.Protected guard={sesion === null}>
        <Stack.Screen name="ingresar" />
        <Stack.Screen name="registro" />
      </Stack.Protected>
      <Stack.Screen name="privacidad" />
    </Stack>
  );
}
