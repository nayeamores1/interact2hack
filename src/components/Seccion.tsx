import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { espacio } from '../tema';
import { Texto } from './Texto';

export function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <View style={estilos.base}>
      <Texto variante="pieza" accessibilityRole="header">
        {titulo}
      </Texto>
      {children}
    </View>
  );
}

const estilos = StyleSheet.create({ base: { gap: espacio.m, marginTop: espacio.s } });
