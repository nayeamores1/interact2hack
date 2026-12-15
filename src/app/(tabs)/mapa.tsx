import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Linking, Pressable, StyleSheet, View } from "react-native";
import { Boton } from "../../components/Boton";
import { Lista } from "../../components/Lista";
import { MapaCampus } from "../../components/MapaCampus";
import { Pantalla } from "../../components/Pantalla";
import { Seccion } from "../../components/Seccion";
import { Texto } from "../../components/Texto";
import type { Sede } from "../../datos/tipos";
import { useColeccion } from "../../estado/useColeccion";
import { useUbicacion } from "../../estado/useUbicacion";
import {
  distanciaMetros,
  lejosDelCampus,
  rutaAPie,
  textoGuia,
  urlGoogleMaps,
  type Punto,
} from "../../logica/guia";
import { colores, espacio, toque } from "../../tema";

type Guia = {
  yo: Punto;
  linea: [number, number][];
  encuadrar: boolean;
  metros: number;
};

const conPosicion = (s: Sede): s is Sede & { lat: number; lng: number } =>
  s.lat !== undefined && s.lng !== undefined;

export default function Mapa() {
  const { sede } = useLocalSearchParams<{ sede?: string }>();
  const sedes = useColeccion("sedes");
  const [enFoco, setEnFoco] = useState(true);
  useFocusEffect(
    useCallback(() => {
      setEnFoco(true);
      return () => setEnFoco(false);
    }, []),
  );
  const [elegida, setElegida] = useState<string | undefined>(sede);
  const [moviendo, setMoviendo] = useState(false);
  const [guiando, setGuiando] = useState(false);
  const [guia, setGuia] = useState<Guia>();
  useEffect(() => {
    if (sede) setElegida(sede);
  }, [sede]);

  const destino = (sedes.datos ?? []).find((s) => s.id === elegida);
  const ubicacion = useUbicacion(guiando && enFoco);
  // Cambiar de sede o salir del mapa apaga la guía.
  useEffect(() => setGuiando(false), [elegida]);
  useEffect(() => {
    if (!enFoco) setGuiando(false);
  }, [enFoco]);

  // Pide la ruta al empezar y cuando te mueves más de 15 m desde la última.
  const ultima = useRef<Punto>(undefined);
  useEffect(() => {
    if (!guiando) {
      setGuia(undefined);
      ultima.current = undefined;
      return;
    }
    const yo = ubicacion.punto;
    if (!yo || !destino || !conPosicion(destino) || lejosDelCampus(yo)) return;
    const primera = !ultima.current;
    if (ultima.current && distanciaMetros(ultima.current, yo) < 15) {
      setGuia(
        (g) =>
          g && {
            ...g,
            yo,
            encuadrar: false,
            metros: distanciaMetros(yo, destino),
          },
      );
      return;
    }
    ultima.current = yo;
    let vigente = true;
    rutaAPie(yo, destino).then((r) => {
      if (vigente)
        setGuia({ yo, linea: r.linea, metros: r.metros, encuadrar: primera });
    });
    return () => {
      vigente = false;
    };
  }, [guiando, ubicacion.punto, destino]);

  const abrirGoogle = () =>
    destino && conPosicion(destino) && Linking.openURL(urlGoogleMaps(destino));

  return (
    <Pantalla
      titulo="Mapa"
      sobretitulo="Campus Cumbayá · USFQ"
      enPestana
      desplazable={!moviendo}
    >
      <MapaCampus
        sedes={(sedes.datos ?? [])
          .filter(conPosicion)
          .map((s) => ({
            id: s.id,
            numero: s.numero,
            nombre: s.nombre,
            lat: s.lat,
            lng: s.lng,
          }))}
        elegida={elegida}
        alElegir={setElegida}
        alInteractuar={setMoviendo}
        guia={
          guia && { yo: guia.yo, linea: guia.linea, encuadrar: guia.encuadrar }
        }
      />
      <Seccion titulo="Sedes del evento">
        <Lista {...sedes} vacio="Todavía no hay sedes publicadas.">
          {(lista) =>
            [...lista]
              .sort((a, b) => a.numero - b.numero)
              .map((s) => {
                const activa = elegida === s.id;
                return (
                  <View
                    key={s.id}
                    style={[estilos.fila, activa && estilos.filaActiva]}
                  >
                    <Pressable
                      accessibilityRole="button"
                      accessibilityState={{ selected: activa }}
                      onPress={() => setElegida(s.id)}
                      style={estilos.cabeza}
                    >
                      <Texto
                        variante="destacado"
                        color={activa ? "lima" : "texto"}
                      >
                        {s.numero}. {s.nombre}
                      </Texto>
                      <Texto
                        variante="nota"
                        color={activa ? "texto" : "textoSuave"}
                      >
                        {s.descripcion}
                      </Texto>
                      {!conPosicion(s) && (
                        <Texto variante="nota" color="textoSuave">
                          Ubicación en el mapa por marcar.
                        </Texto>
                      )}
                    </Pressable>
                    {activa && conPosicion(s) && (
                      <View style={estilos.guia}>
                        {guiando && (
                          <EstadoGuia
                            estado={ubicacion.estado}
                            lejos={
                              !!ubicacion.punto &&
                              lejosDelCampus(ubicacion.punto)
                            }
                            metros={guia?.metros}
                            nombre={s.nombre}
                          />
                        )}
                        <Boton
                          texto={guiando ? "Dejar de guiar" : "Cómo llegar"}
                          variante={guiando ? "secundario" : "principal"}
                          alPresionar={() => setGuiando(!guiando)}
                        />
                        {guiando &&
                          (ubicacion.estado === "sin-permiso" ||
                            ubicacion.estado === "error" ||
                            (ubicacion.punto &&
                              lejosDelCampus(ubicacion.punto))) && (
                            <Boton
                              texto="Abrir en Google Maps"
                              variante="texto"
                              alPresionar={abrirGoogle}
                            />
                          )}
                      </View>
                    )}
                  </View>
                );
              })
          }
        </Lista>
      </Seccion>
    </Pantalla>
  );
}

function EstadoGuia({
  estado,
  lejos,
  metros,
  nombre,
}: {
  estado: string;
  lejos: boolean;
  metros?: number;
  nombre: string;
}) {
  const texto =
    estado === "sin-permiso"
      ? "Activa la ubicación para guiarte."
      : estado === "error"
        ? "No pudimos leer tu ubicación. Revisa que el GPS esté encendido."
        : lejos
          ? "Estás lejos del campus. Ábrelo en Google Maps para llegar."
          : metros === undefined
            ? "Buscando tu ubicación…"
            : textoGuia(metros, nombre);
  return (
    <Texto variante="destacado" color="lima" accessibilityLiveRegion="polite">
      {texto}
    </Texto>
  );
}

const estilos = StyleSheet.create({
  fila: {
    gap: espacio.s,
    padding: espacio.m,
    borderWidth: 1,
    borderColor: colores.borde,
    backgroundColor: colores.superficie,
  },
  filaActiva: { borderColor: colores.lima },
  cabeza: { minHeight: toque.minimo, gap: espacio.s },
  guia: { gap: espacio.s, marginTop: espacio.s },
});
