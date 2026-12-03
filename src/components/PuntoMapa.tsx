import { Pressable, StyleSheet, View } from 'react-native';
import { colores, radio, toque } from '../tema';
import { Texto } from './Texto';

interface Props {
  numero: number;
  nombre: string;
  seleccionado: boolean;
  alPresionar: () => void;
}

export function PuntoMapa({ numero, nombre, seleccionado, alPresionar }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Sede ${numero}: ${nombre}`}
      accessibilityState={{ selected: seleccionado }}
      onPress={alPresionar}
      style={estilos.zona}
    >
      <View style={[estilos.punto, seleccionado && estilos.activo]}>
        <Texto variante="destacado" color={seleccionado ? 'tinta' : 'texto'}>
          {numero}
        </Texto>
      </View>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  zona: { width: toque.minimo, height: toque.minimo, alignItems: 'center', justifyContent: 'center' },
  punto: { width: 36, height: 36, borderRadius: radio.circulo, borderWidth: 2, borderColor: colores.morado, backgroundColor: colores.fondo, alignItems: 'center', justifyContent: 'center' },
  activo: { backgroundColor: colores.lima, borderColor: colores.lima },
});
