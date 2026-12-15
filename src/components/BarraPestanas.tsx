import { Tabs } from 'expo-router/js-tabs';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colores, espacio, radio, toque } from '../tema';
import { Icono, type NombreIcono } from './Icono';
import { Texto } from './Texto';

const iconos: Record<string, NombreIcono> = { index: 'agenda', retos: 'retos', mapa: 'mapa', aliados: 'aliados', mas: 'mas' };

type Props = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

export function BarraPestanas({ state, descriptors, emitter, navigateToTab }: Props) {
  const { bottom } = useSafeAreaInsets();
  return (
    <View style={[estilos.barra, { paddingBottom: bottom }]} accessibilityRole="tablist">
      {state.routes.map((ruta, i) => {
        const activa = state.index === i;
        const titulo = descriptors[ruta.key].options.title ?? ruta.name;
        return (
          <Pressable
            key={ruta.key}
            accessibilityRole="tab"
            accessibilityLabel={titulo}
            accessibilityState={{ selected: activa }}
            onPress={() => {
              const evento = emitter.emit({ type: 'tabPress', target: ruta.key, canPreventDefault: true });
              if (!activa && !evento.defaultPrevented) navigateToTab(ruta.key);
            }}
            style={estilos.pestana}
          >
            <View style={[estilos.indicador, activa && estilos.indicadorActivo]} />
            {iconos[ruta.name] && <Icono nombre={iconos[ruta.name]} color={activa ? 'lima' : 'textoSuave'} />}
            <Texto variante="boton" color={activa ? 'lima' : 'textoSuave'}>
              {titulo}
            </Texto>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  barra: { flexDirection: 'row', backgroundColor: colores.tinta, borderTopWidth: 1, borderTopColor: colores.borde },
  pestana: { flex: 1, minHeight: toque.barra, alignItems: 'center', justifyContent: 'center', gap: espacio.xs, paddingTop: espacio.xs },
  indicador: { width: 8, height: 4, borderRadius: radio.circulo, borderWidth: 1, borderColor: colores.bordeControl },
  indicadorActivo: { width: 24, backgroundColor: colores.lima, borderColor: colores.lima },
});
