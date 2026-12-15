import { StyleSheet, View } from 'react-native';
import type { TipoAliado } from '../datos/tipos';
import { colores, medidas } from '../tema';
import { Texto } from './Texto';

/** Bloque recto con las iniciales: reemplaza la foto o el logo mientras no haya oficiales. */
export function Iniciales({ nombre, tipo, grande, lado: ladoPedido }: { nombre: string; tipo: TipoAliado; grande?: boolean; lado?: number }) {
  const letras = nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
  const lado = ladoPedido ?? (grande ? medidas.inicialesGrande : medidas.iniciales);
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no"
      style={[estilos.base, { width: lado, height: lado }, tipo === 'auspiciante' ? estilos.auspiciante : tipo === 'juez' ? estilos.juez : estilos.mentor]}
    >
      <Texto variante={grande ? 'titulo' : 'pieza'} color={tipo === 'mentor' ? 'tinta' : 'texto'}>
        {letras}
      </Texto>
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  mentor: { backgroundColor: colores.lima, borderColor: colores.lima },
  juez: { backgroundColor: colores.moradoProfundo, borderColor: colores.morado },
  auspiciante: { backgroundColor: colores.elevada, borderColor: colores.morado },
});
