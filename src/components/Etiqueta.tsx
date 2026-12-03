import { StyleSheet, View } from 'react-native';
import { colores, espacio } from '../tema';
import { Texto } from './Texto';

const tonos = {
  neutro: { borde: 'bordeControl', texto: 'textoSuave', fondo: undefined },
  ahora: { borde: 'lima', texto: 'tinta', fondo: 'lima' },
  aviso: { borde: 'aviso', texto: 'aviso', fondo: undefined },
  exito: { borde: 'lima', texto: 'lima', fondo: undefined },
} as const;

export function Etiqueta({ texto, tono = 'neutro' }: { texto: string; tono?: keyof typeof tonos }) {
  const t = tonos[tono];
  return (
    <View style={[estilos.base, { borderColor: colores[t.borde] }, t.fondo && { backgroundColor: colores[t.fondo] }]}>
      <Texto variante="etiqueta" color={t.texto}>
        {texto}
      </Texto>
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { alignSelf: 'flex-start', borderWidth: 1, paddingHorizontal: espacio.s, paddingVertical: espacio.xs },
});
