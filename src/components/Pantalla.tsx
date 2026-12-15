import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { repositorio } from '../datos';
import { colores, espacio, medidas } from '../tema';
import { Boton } from './Boton';
import { Texto } from './Texto';

interface Props {
  titulo?: string;
  sobretitulo?: string;
  volver?: boolean;
  /** Las pestañas ya reservan el borde inferior. */
  enPestana?: boolean;
  /** Falso mientras se mueve un mapa, para que la pantalla no se desplace. */
  desplazable?: boolean;
  children: ReactNode;
}

export function Pantalla({ titulo, sobretitulo, volver, enPestana, desplazable = true, children }: Props) {
  return (
    <SafeAreaView style={estilos.fondo} edges={enPestana ? ['top', 'left', 'right'] : ['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView style={estilos.fondo} behavior={Platform.OS === 'web' ? undefined : 'padding'}>
        <ScrollView contentContainerStyle={estilos.contenido} keyboardShouldPersistTaps="handled" scrollEnabled={desplazable}>
          {volver && (
            <View style={estilos.volver}>
              <Boton texto="← Volver" variante="texto" alPresionar={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
            </View>
          )}
          {repositorio.modo === 'demo' && (
            <Texto variante="etiqueta" color="aviso">
              Modo demostración · datos de muestra
            </Texto>
          )}
          {titulo && (
            <View style={estilos.cabecera}>
              {sobretitulo && (
                <Texto variante="etiqueta" color="morado">
                  {sobretitulo}
                </Texto>
              )}
              <Texto variante="granTitulo" accessibilityRole="header">
                {titulo}
              </Texto>
            </View>
          )}
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: colores.fondo },
  contenido: { padding: medidas.margen, paddingBottom: espacio.xxxl, gap: espacio.l, width: '100%', maxWidth: 640, alignSelf: 'center' },
  volver: { alignItems: 'flex-start', marginLeft: -espacio.s },
  cabecera: { gap: espacio.s },
});
