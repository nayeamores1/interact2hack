import { StyleSheet, View } from 'react-native';
import { colores, espacio } from '../tema';
import { Texto } from './Texto';

export function Aviso({ texto, tono = 'aviso' }: { texto: string; tono?: 'aviso' | 'error' | 'exito' }) {
  const color = tono === 'exito' ? 'lima' : tono;
  const simbolo = tono === 'exito' ? '✓' : tono === 'error' ? '✕' : '!';
  return (
    <View accessibilityRole="alert" style={[estilos.base, { borderColor: colores[color] }]}>
      <Texto variante="nota" color={color}>
        {simbolo} {texto}
      </Texto>
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { borderLeftWidth: 4, backgroundColor: colores.superficie, padding: espacio.m },
});
