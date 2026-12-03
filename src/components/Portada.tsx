import { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colores, espacio, medidas, movimiento } from '../tema';
import { Marca } from './Marca';
import { PortalNooby } from './PortalNooby';
import { Texto } from './Texto';

/** Splash propio. Termina solo y se puede saltar con un toque. */
export function Portada({ alTerminar }: { alTerminar: () => void }) {
  useEffect(() => {
    const id = setTimeout(alTerminar, movimiento.nooby + 600);
    return () => clearTimeout(id);
  }, []);

  return (
    <Pressable style={estilos.fondo} onPress={alTerminar} accessibilityRole="button" accessibilityLabel="Interact2Hack. Toca para entrar">
      <SafeAreaView style={estilos.contenido}>
        <Marca ancho={260} />
        <PortalNooby ancho={medidas.nooby} />
        <Texto variante="titulo" style={estilos.centrado}>
          Tu próxima idea está por salir.
        </Texto>
        <Texto variante="etiqueta" color="textoSuave">
          Toca para entrar
        </Texto>
      </SafeAreaView>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: colores.fondo },
  contenido: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: espacio.xl, padding: espacio.xl },
  centrado: { textAlign: 'center' },
});
