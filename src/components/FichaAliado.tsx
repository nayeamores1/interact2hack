import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import type { Aliado } from '../datos/tipos';
import { etiquetaTipo } from '../logica/formularios';
import { colores, espacio } from '../tema';
import { Etiqueta } from './Etiqueta';
import { Iniciales } from './Iniciales';
import { Texto } from './Texto';

/** Tarjeta de un mentor, juez o auspiciante. Abre su detalle (E8). */
export function FichaAliado({ aliado }: { aliado: Aliado }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${etiquetaTipo[aliado.tipo]}: ${aliado.nombre}. Ver ficha`}
      onPress={() => router.push({ pathname: '/aliado/[id]', params: { id: aliado.id } })}
      style={({ pressed }) => [estilos.base, pressed && estilos.presionada]}
    >
      <Iniciales nombre={aliado.nombre} tipo={aliado.tipo} />
      <View style={estilos.textos}>
        <View style={estilos.etiquetas}>
          <Etiqueta texto={etiquetaTipo[aliado.tipo]} />
          {aliado.muestra && <Etiqueta texto="Muestra" />}
        </View>
        <Texto variante="destacado">{aliado.nombre}</Texto>
        {(aliado.especialidad ?? aliado.organizacion) && (
          <Texto variante="nota" color="morado">
            {aliado.especialidad ?? aliado.organizacion}
          </Texto>
        )}
      </View>
      <Texto variante="pieza" color="morado">
        →
      </Texto>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', gap: espacio.m, padding: espacio.m, backgroundColor: colores.superficie, borderWidth: 1, borderColor: colores.borde },
  presionada: { backgroundColor: colores.elevada },
  textos: { flex: 1, gap: espacio.xs },
  etiquetas: { flexDirection: 'row', flexWrap: 'wrap', gap: espacio.s },
});
