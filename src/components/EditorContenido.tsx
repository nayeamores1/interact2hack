import { useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { repositorio } from '../datos';
import type { NombreColeccion } from '../datos/tipos';
import { useColeccion } from '../estado/useColeccion';
import { formularios, validarContenido, valoresIniciales, type Campo, type Valores } from '../logica/formularios';
import { colores, espacio, toque } from '../tema';
import { Aviso } from './Aviso';
import { Boton } from './Boton';
import { CampoTexto } from './CampoTexto';
import { Selector } from './Selector';
import { Texto } from './Texto';

interface Props {
  coleccion: NombreColeccion;
  item?: { id: string; publicadoEn?: number };
  alCerrar: (guardado: boolean) => void;
}

export function EditorContenido({ coleccion, item, alCerrar }: Props) {
  const sedes = useColeccion('sedes');
  const [valores, setValores] = useState<Valores>(() => valoresIniciales(coleccion, item));
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [fallo, setFallo] = useState<string>();
  const [ocupado, setOcupado] = useState(false);

  async function guardar() {
    // Al editar un anuncio se conserva su hora de publicación.
    const r = validarContenido(coleccion, valores, item?.publicadoEn);
    setErrores(r.errores);
    setFallo(undefined);
    if (!r.valido) return setFallo('Revisa los campos marcados.');
    setOcupado(true);
    try {
      await repositorio.guardar(coleccion, r.item as never, item?.id);
      alCerrar(true);
    } catch (e) {
      setFallo((e as Error).message);
      setOcupado(false);
    }
  }

  function dibujar(c: Campo) {
    const poner = (v: string | boolean) => setValores((a) => ({ ...a, [c.nombre]: v }));
    if (c.tipo === 'interruptor') {
      return (
        <View key={c.nombre} style={estilos.interruptor}>
          <Texto style={estilos.rotulo}>
            {c.etiqueta}: {valores[c.nombre] ? 'Sí' : 'No'}
          </Texto>
          <Switch
            accessibilityLabel={c.etiqueta}
            value={valores[c.nombre] === true}
            onValueChange={poner}
            trackColor={{ false: colores.bordeControl, true: colores.moradoProfundo }}
            thumbColor={valores[c.nombre] ? colores.lima : colores.texto}
          />
        </View>
      );
    }
    const opciones =
      c.tipo === 'sede'
        ? [{ valor: '', etiqueta: 'Sin sede' }, ...(sedes.datos ?? []).map((s) => ({ valor: s.id, etiqueta: s.nombre }))]
        : c.opciones;
    if (opciones) {
      return (
        <View key={c.nombre} style={estilos.grupo}>
          <Texto variante="etiqueta">{c.etiqueta}</Texto>
          <Selector etiqueta={c.etiqueta} opciones={opciones} valor={String(valores[c.nombre])} alElegir={poner} />
          {errores[c.nombre] && (
            <Texto variante="nota" color="error">
              ✕ {errores[c.nombre]}
            </Texto>
          )}
        </View>
      );
    }
    return (
      <CampoTexto
        key={c.nombre}
        etiqueta={c.etiqueta}
        valor={String(valores[c.nombre])}
        alCambiar={poner}
        error={errores[c.nombre]}
        ayuda={c.ayuda}
        multiline={c.tipo === 'multilinea'}
        keyboardType={c.tipo === 'numero' ? 'number-pad' : c.tipo === 'latitud' || c.tipo === 'longitud' ? 'numbers-and-punctuation' : c.tipo === 'enlace' ? 'url' : 'default'}
        autoCapitalize={c.tipo === 'enlace' ? 'none' : 'sentences'}
      />
    );
  }

  return (
    <>
      {formularios[coleccion].campos.map(dibujar)}
      {fallo && <Aviso tono="error" texto={fallo} />}
      <Boton texto={coleccion === 'anuncios' && !item ? 'Publicar anuncio' : 'Guardar'} alPresionar={guardar} cargando={ocupado} />
      <Boton texto="Cancelar" variante="secundario" alPresionar={() => alCerrar(false)} />
    </>
  );
}

const estilos = StyleSheet.create({
  grupo: { gap: espacio.s },
  interruptor: { flexDirection: 'row', alignItems: 'center', gap: espacio.m, minHeight: toque.minimo },
  rotulo: { flex: 1 },
});
