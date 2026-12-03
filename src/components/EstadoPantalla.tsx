import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { colores, espacio, medidas } from '../tema';
import { Boton } from './Boton';
import { PortalNooby } from './PortalNooby';
import { Texto } from './Texto';

interface Props {
  tipo: 'cargando' | 'vacio' | 'error';
  mensaje: string;
  accion?: { texto: string; alPresionar: () => void };
}

export function EstadoPantalla({ tipo, mensaje, accion }: Props) {
  return (
    <View style={estilos.base} accessibilityLiveRegion="polite">
      {tipo === 'cargando' && <ActivityIndicator size="large" color={colores.morado} />}
      {tipo === 'vacio' && <PortalNooby ancho={medidas.noobyMinimo} />}
      {tipo === 'error' && (
        <Texto variante="titulo" color="error">
          ✕ Algo falló
        </Texto>
      )}
      <Texto color="textoSuave" style={estilos.centrado}>
        {mensaje}
      </Texto>
      {accion && <Boton texto={accion.texto} variante="secundario" alPresionar={accion.alPresionar} />}
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { alignItems: 'center', gap: espacio.l, paddingVertical: espacio.xxl },
  centrado: { textAlign: 'center' },
});
