import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Aviso } from '../../components/Aviso';
import { Etiqueta } from '../../components/Etiqueta';
import { Lista } from '../../components/Lista';
import { MapaCampus } from '../../components/MapaCampus';
import { Pantalla } from '../../components/Pantalla';
import { Seccion } from '../../components/Seccion';
import { Texto } from '../../components/Texto';
import { useColeccion } from '../../estado/useColeccion';
import { colores, espacio, toque } from '../../tema';

export default function Mapa() {
  const { sede } = useLocalSearchParams<{ sede?: string }>();
  const sedes = useColeccion('sedes');
  const [elegida, setElegida] = useState<string | undefined>(sede);
  const [moviendo, setMoviendo] = useState(false);
  useEffect(() => {
    if (sede) setElegida(sede);
  }, [sede]);

  return (
    <Pantalla titulo="Mapa" sobretitulo="Campus Cumbayá · USFQ" enPestana desplazable={!moviendo}>
      <MapaCampus
        sedes={(sedes.datos ?? []).flatMap((s) => (s.lat !== undefined && s.lng !== undefined ? [{ id: s.id, numero: s.numero, nombre: s.nombre, lat: s.lat, lng: s.lng }] : []))}
        elegida={elegida}
        alElegir={setElegida}
        alInteractuar={setMoviendo}
      />
      <Aviso texto="Mapa del campus con datos de OpenStreetMap. No es un plano oficial del evento y no usa tu ubicación." />
      <Seccion titulo="Sedes del evento">
        <Lista {...sedes} vacio="Todavía no hay sedes publicadas.">
          {(lista) =>
            [...lista]
              .sort((a, b) => a.numero - b.numero)
              .map((s) => {
                const activa = elegida === s.id;
                return (
                  <Pressable
                    key={s.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected: activa }}
                    onPress={() => setElegida(s.id)}
                    style={[estilos.fila, activa && estilos.filaActiva]}
                  >
                    <Texto variante="destacado" color={activa ? 'lima' : 'texto'}>
                      {s.numero}. {s.nombre}
                      {activa ? ' · Elegida' : ''}
                    </Texto>
                    <Etiqueta texto={s.validada ? 'Validada' : 'Por confirmar'} tono={s.validada ? 'exito' : 'aviso'} />
                    <Texto variante="nota" color="textoSuave">
                      {s.lat !== undefined && s.lng !== undefined ? (activa ? 'Marcada en el mapa, en lima.' : 'Toca para verla en el mapa.') : 'Ubicación en el mapa por marcar.'}
                    </Texto>
                    {activa && <Texto variante="nota">{s.descripcion}</Texto>}
                  </Pressable>
                );
              })
          }
        </Lista>
      </Seccion>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  fila: { minHeight: toque.minimo, gap: espacio.s, padding: espacio.m, borderWidth: 1, borderColor: colores.borde, backgroundColor: colores.superficie },
  filaActiva: { borderColor: colores.lima },
});
