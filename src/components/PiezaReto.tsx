import { Pressable, StyleSheet, View } from 'react-native';
import type { Categoria, Reto } from '../datos/tipos';
import { etiquetaCategoria } from '../logica/formularios';
import { colores, espacio } from '../tema';
import { Etiqueta } from './Etiqueta';
import { Texto } from './Texto';

const folios: Record<Categoria, { numero: string; signo: string }> = {
  diseno: { numero: '01', signo: '╱╱' },
  programacion: { numero: '02', signo: '</>' },
  videojuegos: { numero: '03', signo: '▚▞' },
  otra: { numero: '04', signo: '✦' },
};

/** Cada disciplina tiene forma, folio y nombre propios. */
export function PiezaReto({ reto, alAbrir }: { reto: Reto; alAbrir: () => void }) {
  const f = folios[reto.categoria];
  const categoria = etiquetaCategoria[reto.categoria];
  return (
    <View>
      {reto.categoria === 'videojuegos' && <View style={estilos.capa} />}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${categoria}: ${reto.titulo}. Abrir reto`}
        onPress={alAbrir}
        style={({ pressed }) => [estilos.base, estilos[reto.categoria], pressed && estilos.presionada]}
      >
        <View style={estilos.cabecera}>
          <Texto variante="etiqueta" color="morado">
            {f.numero} · {categoria}
          </Texto>
          <Texto variante="pieza" color="morado" importantForAccessibility="no" accessibilityElementsHidden>
            {f.signo}
          </Texto>
        </View>
        <Texto variante="pieza">{reto.titulo}</Texto>
        <Texto variante="nota" color="textoSuave">
          {reto.resumen}
        </Texto>
        <View style={estilos.etiquetas}>
          {reto.muestra && <Etiqueta texto="Muestra" />}
          {!reto.publicado && <Etiqueta texto="Sin publicar" tono="aviso" />}
          {reto.novedades && <Etiqueta texto="Con novedades" tono="exito" />}
        </View>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { backgroundColor: colores.superficie, padding: espacio.l, gap: espacio.s, borderColor: colores.borde, borderWidth: 1 },
  presionada: { backgroundColor: colores.elevada },
  diseno: { borderLeftWidth: 12, borderLeftColor: colores.moradoProfundo },
  programacion: { marginLeft: espacio.l, borderLeftWidth: 5, borderLeftColor: colores.morado },
  videojuegos: { borderWidth: 2, borderColor: colores.morado, marginRight: espacio.s, marginBottom: espacio.s },
  otra: { borderTopWidth: 5, borderTopColor: colores.morado },
  capa: { position: 'absolute', left: espacio.s, top: espacio.s, right: 0, bottom: 0, backgroundColor: colores.moradoProfundo },
  cabecera: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  etiquetas: { flexDirection: 'row', flexWrap: 'wrap', gap: espacio.s },
});
