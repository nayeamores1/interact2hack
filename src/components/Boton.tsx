import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { colores, espacio, toque } from '../tema';
import { Texto } from './Texto';

interface Props {
  texto: string;
  alPresionar?: () => void;
  variante?: 'principal' | 'secundario' | 'texto' | 'peligro';
  deshabilitado?: boolean;
  cargando?: boolean;
  etiqueta?: string;
}

export function Boton({ texto, alPresionar, variante = 'principal', deshabilitado, cargando, etiqueta }: Props) {
  const inactivo = deshabilitado || cargando;
  const color =
    deshabilitado ? 'textoSuave' : variante === 'principal' ? 'tinta' : variante === 'peligro' ? 'error' : variante === 'texto' ? 'morado' : 'texto';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={etiqueta ?? texto}
      accessibilityState={{ disabled: !!inactivo, busy: !!cargando }}
      disabled={inactivo}
      onPress={alPresionar}
      style={({ pressed }) => [
        estilos.base,
        estilos[variante],
        pressed && (variante === 'principal' ? estilos.principalPresionado : estilos.presionado),
        deshabilitado && estilos.deshabilitado,
      ]}
    >
      {cargando && <ActivityIndicator color={colores[color]} />}
      <Texto variante="boton" color={color} style={[estilos.centrado, variante === 'texto' && estilos.subrayado]}>
        {texto}
      </Texto>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    minHeight: toque.boton,
    paddingHorizontal: espacio.l,
    paddingVertical: espacio.m,
    flexDirection: 'row',
    gap: espacio.s,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  principal: { backgroundColor: colores.morado },
  principalPresionado: { backgroundColor: colores.moradoPresionado },
  secundario: { borderColor: colores.bordeControl },
  peligro: { borderColor: colores.error },
  texto: { minHeight: toque.minimo, paddingHorizontal: espacio.s },
  presionado: { backgroundColor: colores.elevada },
  deshabilitado: { backgroundColor: colores.superficie, borderColor: colores.borde },
  centrado: { textAlign: 'center', flexShrink: 1 },
  subrayado: { textDecorationLine: 'underline' },
});
