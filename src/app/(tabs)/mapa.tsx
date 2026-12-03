import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Aviso } from '../../components/Aviso';
import { Etiqueta } from '../../components/Etiqueta';
import { Lista } from '../../components/Lista';
import { Pantalla } from '../../components/Pantalla';
import { PuntoMapa } from '../../components/PuntoMapa';
import { Texto } from '../../components/Texto';
import { useColeccion } from '../../estado/useColeccion';
import { colores, espacio, toque } from '../../tema';

export default function Mapa() {
  const { sede } = useLocalSearchParams<{ sede?: string }>();
  const sedes = useColeccion('sedes');
  const [elegida, setElegida] = useState<string | undefined>(sede);
  useEffect(() => {
    if (sede) setElegida(sede);
  }, [sede]);

  return (
    <Pantalla titulo="Mapa" sobretitulo="Campus Cumbayá · USFQ" enPestana>
      <Aviso texto="Esquema ilustrativo: no es un plano oficial ni indica distancias." />
      <Lista {...sedes} vacio="Todavía no hay sedes publicadas.">
        {(lista) => {
          const orden = [...lista].sort((a, b) => a.numero - b.numero);
          return (
            <>
              <View style={estilos.plano}>
                {orden.map((s) => (
                  <View key={s.id} style={[estilos.bloque, elegida === s.id && estilos.bloqueActivo]}>
                    <PuntoMapa numero={s.numero} nombre={s.nombre} seleccionado={elegida === s.id} alPresionar={() => setElegida(s.id)} />
                    <Texto variante="nota" style={estilos.centrado}>
                      {s.nombre}
                    </Texto>
                  </View>
                ))}
              </View>
              {orden.map((s) => {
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
                    {activa && <Texto variante="nota">{s.descripcion}</Texto>}
                  </Pressable>
                );
              })}
            </>
          );
        }}
      </Lista>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  plano: { flexDirection: 'row', flexWrap: 'wrap', gap: espacio.m, padding: espacio.m, borderWidth: 1, borderColor: colores.bordeControl, borderStyle: 'dashed' },
  bloque: { flexGrow: 1, flexBasis: '40%', minHeight: 112, alignItems: 'center', justifyContent: 'center', gap: espacio.s, padding: espacio.s, backgroundColor: colores.superficie },
  bloqueActivo: { backgroundColor: colores.elevada, borderWidth: 2, borderColor: colores.lima },
  centrado: { textAlign: 'center' },
  fila: { minHeight: toque.minimo, gap: espacio.s, padding: espacio.m, borderWidth: 1, borderColor: colores.borde, backgroundColor: colores.superficie },
  filaActiva: { borderColor: colores.lima },
});
