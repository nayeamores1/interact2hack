import { Redirect, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Aviso } from '../../components/Aviso';
import { Boton } from '../../components/Boton';
import { EditorContenido } from '../../components/EditorContenido';
import { Lista } from '../../components/Lista';
import { Pantalla } from '../../components/Pantalla';
import { Texto } from '../../components/Texto';
import { repositorio } from '../../datos';
import { colecciones, type NombreColeccion } from '../../datos/tipos';
import { useColeccion } from '../../estado/useColeccion';
import { formularios } from '../../logica/formularios';
import { colores, espacio } from '../../tema';

export default function RutaColeccion() {
  const { coleccion } = useLocalSearchParams<{ coleccion: string }>();
  if (!colecciones.includes(coleccion as NombreColeccion)) return <Redirect href="/admin" />;
  return <Contenido key={coleccion} coleccion={coleccion as NombreColeccion} />;
}

type Item = { id: string; titulo?: string; nombre?: string };

function Contenido({ coleccion }: { coleccion: NombreColeccion }) {
  const lectura = useColeccion(coleccion);
  const info = formularios[coleccion];
  /** undefined = lista; null = nuevo; objeto = edición. */
  const [editando, setEditando] = useState<Item | null | undefined>(undefined);
  const [porBorrar, setPorBorrar] = useState<string>();
  const [aviso, setAviso] = useState<{ tono: 'error' | 'exito'; texto: string }>();

  async function ejecutar(tarea: () => Promise<void>, exito: string) {
    setAviso(undefined);
    try {
      await tarea();
      setAviso({ tono: 'exito', texto: exito });
    } catch (e) {
      setAviso({ tono: 'error', texto: (e as Error).message });
    }
  }

  if (editando !== undefined) {
    return (
      <Pantalla titulo={editando ? `Editar ${info.singular}` : `Crear ${info.singular}`}>
        <EditorContenido
          coleccion={coleccion}
          item={editando ?? undefined}
          alCerrar={(guardado) => {
            setEditando(undefined);
            setAviso(guardado ? { tono: 'exito', texto: 'Guardado.' } : undefined);
          }}
        />
      </Pantalla>
    );
  }

  return (
    <Pantalla titulo={info.titulo} sobretitulo="Administrar" volver>
      {aviso && <Aviso tono={aviso.tono} texto={aviso.texto} />}
      <Boton texto={`Crear ${info.singular}`} alPresionar={() => setEditando(null)} />
      {lectura.datos?.length === 0 && (
        <Boton texto="Cargar contenido de muestra" variante="secundario" alPresionar={() => ejecutar(() => repositorio.cargarMuestras(coleccion), 'Muestras cargadas.')} />
      )}
      <Lista {...lectura} vacio="Aún no hay contenido.">
        {(lista) =>
          (lista as Item[]).map((item) => {
            const nombre = item.titulo ?? item.nombre ?? item.id;
            return (
              <View key={item.id} style={estilos.fila}>
                <Texto variante="destacado">{nombre}</Texto>
                {porBorrar === item.id ? (
                  <>
                    <Texto variante="nota" color="error">
                      ¿Borrar «{nombre}»? No se puede deshacer.
                    </Texto>
                    <View style={estilos.acciones}>
                      <Boton
                        texto="Sí, borrar"
                        variante="peligro"
                        alPresionar={() => {
                          setPorBorrar(undefined);
                          ejecutar(() => repositorio.borrar(coleccion, item.id), 'Borrado.');
                        }}
                      />
                      <Boton texto="Cancelar" variante="secundario" alPresionar={() => setPorBorrar(undefined)} />
                    </View>
                  </>
                ) : (
                  <View style={estilos.acciones}>
                    <Boton texto="Editar" etiqueta={`Editar ${nombre}`} variante="secundario" alPresionar={() => setEditando(item)} />
                    <Boton texto="Borrar" etiqueta={`Borrar ${nombre}`} variante="texto" alPresionar={() => setPorBorrar(item.id)} />
                  </View>
                )}
              </View>
            );
          })
        }
      </Lista>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  fila: { gap: espacio.m, padding: espacio.l, backgroundColor: colores.superficie, borderWidth: 1, borderColor: colores.borde },
  acciones: { flexDirection: 'row', flexWrap: 'wrap', gap: espacio.s },
});
