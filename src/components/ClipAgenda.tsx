import { StyleSheet, View } from 'react-native';
import type { Actividad } from '../datos/tipos';
import type { EstadoActividad } from '../logica/tiempo';
import { colores, espacio } from '../tema';
import { Aviso } from './Aviso';
import { Boton } from './Boton';
import { Etiqueta } from './Etiqueta';
import { Texto } from './Texto';

const estados = {
  ahora: { texto: '● Ahora', tono: 'ahora' },
  despues: { texto: 'Después', tono: 'neutro' },
  finalizada: { texto: 'Finalizada', tono: 'neutro' },
  'sin-fin': { texto: 'Sin hora de fin', tono: 'aviso' },
} as const;

interface Props {
  actividad: Actividad;
  estado: EstadoActividad;
  sede?: string;
  alVerMapa?: () => void;
  /** Mi ruta. Sin `alAlternarRuta` no se ofrece guardar. */
  guardada?: boolean;
  alAlternarRuta?: () => void;
  cruces?: string[];
  horarioIncompleto?: boolean;
}

/** Un clip de la línea de tiempo: la hora va fuera, a la izquierda. */
export function ClipAgenda({ actividad, estado, sede, alVerMapa, guardada, alAlternarRuta, cruces, horarioIncompleto }: Props) {
  const e = estados[estado];
  const ahora = estado === 'ahora';
  return (
    <View style={estilos.fila}>
      <View style={estilos.regla}>
        <Texto variante="hora" color={ahora ? 'lima' : estado === 'finalizada' ? 'textoSuave' : 'texto'}>
          {actividad.inicio}
        </Texto>
        {actividad.fin && (
          <Texto variante="nota" color="textoSuave">
            {actividad.fin}
          </Texto>
        )}
        <View style={[estilos.linea, ahora && estilos.lineaAhora]} />
      </View>
      <View style={[estilos.clip, ahora && estilos.clipAhora]}>
        <View style={estilos.perforacion} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={estilos.agujero} />
          ))}
        </View>
        <View style={estilos.cuerpo}>
          <View style={estilos.etiquetas}>
            <Etiqueta texto={e.texto} tono={e.tono} />
            {actividad.muestra && <Etiqueta texto="Muestra" />}
            {guardada && <Etiqueta texto="✓ En mi ruta" tono="exito" />}
            {horarioIncompleto && <Etiqueta texto="Horario incompleto" tono="aviso" />}
          </View>
          <Texto variante="destacado" color={estado === 'finalizada' ? 'textoSuave' : 'texto'}>
            {actividad.titulo}
          </Texto>
          <Texto variante="nota" color="textoSuave">
            {sede ?? 'Sede por confirmar'}
          </Texto>
          {actividad.descripcion && <Texto variante="nota">{actividad.descripcion}</Texto>}
          {horarioIncompleto && (
            <Texto variante="nota" color="aviso">
              No podemos comprobar cruces.
            </Texto>
          )}
          {cruces?.map((c) => <Aviso key={c} texto={c} />)}
          {alAlternarRuta && (
            <Boton
              variante="secundario"
              texto={guardada ? 'Quitar de mi ruta' : 'Guardar en mi ruta'}
              etiqueta={guardada ? `Quitar ${actividad.titulo} de mi ruta` : `Guardar ${actividad.titulo} en mi ruta`}
              alPresionar={alAlternarRuta}
            />
          )}
          {sede && alVerMapa && (
            <View style={estilos.accion}>
              <Boton texto="Ver en el mapa" etiqueta={`Ver ${sede} en el mapa`} variante="texto" alPresionar={alVerMapa} />
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: { flexDirection: 'row', gap: espacio.m },
  regla: { width: 66, alignItems: 'flex-start', gap: espacio.xs },
  linea: { flex: 1, width: 2, backgroundColor: colores.borde },
  lineaAhora: { backgroundColor: colores.lima },
  clip: { flex: 1, flexDirection: 'row', backgroundColor: colores.superficie, borderWidth: 1, borderColor: colores.borde },
  clipAhora: { borderColor: colores.lima, borderWidth: 2, backgroundColor: colores.elevada },
  perforacion: { width: 14, alignItems: 'center', justifyContent: 'space-evenly', borderRightWidth: 1, borderRightColor: colores.borde },
  agujero: { width: 6, height: 8, backgroundColor: colores.fondo },
  cuerpo: { flex: 1, padding: espacio.m, gap: espacio.s },
  etiquetas: { flexDirection: 'row', flexWrap: 'wrap', gap: espacio.s },
  accion: { alignItems: 'flex-start', marginLeft: -espacio.s },
});
