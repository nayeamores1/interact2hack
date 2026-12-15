import { StyleSheet, View } from 'react-native';
import { colores, espacio, medidas } from '../tema';
import { Boton } from './Boton';

/** Controles y estilos que comparten el mapa del teléfono y el de la web. */
export function Controles({ modo, alCentrar, alCambiar }: { modo: '3d' | '2d'; alCentrar: () => void; alCambiar: () => void }) {
  return (
    <View style={estilos.controles}>
      <View style={estilos.control}>
        <Boton texto="Centrar campus" variante="secundario" alPresionar={alCentrar} />
      </View>
      <View style={estilos.control}>
        <Boton texto={modo === '3d' ? 'Vista 2D' : 'Vista 3D'} variante="secundario" alPresionar={alCambiar} />
      </View>
    </View>
  );
}

export const estilos = StyleSheet.create({
  marco: { height: medidas.mapaAlto, borderWidth: 1, borderColor: colores.bordeControl, backgroundColor: colores.fondo, overflow: 'hidden' },
  web: { flex: 1, backgroundColor: colores.fondo },
  cubierta: { ...StyleSheet.absoluteFill, justifyContent: 'center', backgroundColor: colores.fondo },
  controles: { flexDirection: 'row', gap: espacio.s },
  control: { flex: 1 },
});
