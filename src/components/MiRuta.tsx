import { StyleSheet, View } from 'react-native';
import type { Actividad, Guardada, Sede } from '../datos/tipos';
import { armarRuta, buscarCruces, intervalo, textoCruce } from '../logica/ruta';
import { diasDeAgenda, estadoActividad, nombreDia } from '../logica/tiempo';
import { colores, espacio } from '../tema';
import { Aparecer } from './Aparecer';
import { Boton } from './Boton';
import { ClipAgenda } from './ClipAgenda';
import { Etiqueta } from './Etiqueta';
import { Seccion } from './Seccion';
import { Texto } from './Texto';

interface Props {
  guardadas: Guardada[];
  actividades: Actividad[];
  sedes?: Sede[];
  ahora: Date;
  alQuitar: (id: string) => void;
  alVerMapa: (sede?: string) => void;
}

/** La secuencia propia: lo guardado por día, con cruces y retiradas. */
export function MiRuta({ guardadas, actividades, sedes, ahora, alQuitar, alVerMapa }: Props) {
  const { vigentes, retiradas } = armarRuta(guardadas, actividades);
  const cruces = buscarCruces(vigentes);
  return (
    <>
      {retiradas.map((g) => (
        <View key={g.id} style={estilos.retirada}>
          <Etiqueta texto="Actividad retirada" tono="aviso" />
          <Texto variante="destacado">{g.titulo}</Texto>
          <Texto variante="nota" color="textoSuave">
            Ya no está en la agenda publicada.
          </Texto>
          <Boton variante="secundario" texto="Quitar de mi ruta" etiqueta={`Quitar ${g.titulo} de mi ruta`} alPresionar={() => alQuitar(g.id)} />
        </View>
      ))}
      {diasDeAgenda(vigentes).map((dia) => (
        <Seccion key={dia} titulo={nombreDia(dia)}>
          {vigentes
            .filter((a) => a.fecha === dia)
            .map((a, i) => (
              <Aparecer key={a.id} orden={i}>
                <ClipAgenda
                  actividad={a}
                  estado={estadoActividad(a, ahora)}
                  sede={sedes?.find((s) => s.id === a.sede)?.nombre}
                  alVerMapa={() => alVerMapa(a.sede)}
                  guardada
                  alAlternarRuta={() => alQuitar(a.id)}
                  cruces={cruces[a.id]?.map(textoCruce)}
                  horarioIncompleto={!intervalo(a)}
                />
              </Aparecer>
            ))}
        </Seccion>
      ))}
    </>
  );
}

const estilos = StyleSheet.create({
  retirada: { gap: espacio.s, padding: espacio.m, backgroundColor: colores.superficie, borderWidth: 1, borderColor: colores.aviso },
});
