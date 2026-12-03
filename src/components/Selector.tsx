import { Pressable, StyleSheet, View } from 'react-native';
import { colores, espacio, toque } from '../tema';
import { Texto } from './Texto';

interface Props {
  etiqueta: string;
  opciones: { valor: string; etiqueta: string }[];
  valor: string;
  alElegir: (valor: string) => void;
}

/** Opciones en fila. La elegida lleva borde lima y un punto. */
export function Selector({ etiqueta, opciones, valor, alElegir }: Props) {
  return (
    <View style={estilos.fila} accessibilityRole="radiogroup" accessibilityLabel={etiqueta}>
      {opciones.map((o) => {
        const activa = o.valor === valor;
        return (
          <Pressable
            key={o.valor}
            accessibilityRole="radio"
            accessibilityState={{ checked: activa }}
            onPress={() => alElegir(o.valor)}
            style={[estilos.opcion, activa && estilos.activa]}
          >
            <Texto variante="boton" color={activa ? 'lima' : 'texto'}>
              {activa ? '● ' : ''}
              {o.etiqueta}
            </Texto>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: { flexDirection: 'row', flexWrap: 'wrap', gap: espacio.s },
  opcion: { minHeight: toque.minimo, paddingHorizontal: espacio.m, justifyContent: 'center', borderWidth: 1, borderColor: colores.bordeControl },
  activa: { borderColor: colores.lima, borderWidth: 2, backgroundColor: colores.elevada },
});
