import { createElement, useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import { htmlMapaCampus, type MensajeMapa, type OrdenMapa, type PuntoSede } from '../logica/mapaCampus';
import { EstadoPantalla } from './EstadoPantalla';
import { Controles, estilos } from './MapaControles';

interface Props {
  sedes: PuntoSede[];
  elegida?: string;
  alElegir?: (id: string) => void;
  /** E10: tu punto y la ruta a pie; `encuadrar` acerca el mapa a toda la ruta. */
  guia?: { yo: { lat: number; lng: number }; linea: [number, number][]; encuadrar: boolean };
  alInteractuar?: (activo: boolean) => void;
}

/** E9: en la web el mismo HTML corre en un iframe. */
export function MapaCampus({ sedes, elegida, alElegir, guia }: Props) {
  // Un blob conserva el origen de la app; con srcdoc el navegador puede aislar el iframe y MapLibre no arranca sus workers.
  const url = useMemo(() => URL.createObjectURL(new Blob([htmlMapaCampus()], { type: 'text/html' })), []);
  useEffect(() => () => URL.revokeObjectURL(url), [url]);
  const marco = useRef<HTMLIFrameElement>(null);
  const [estado, setEstado] = useState<'cargando' | 'listo' | 'error'>('cargando');
  const [intento, setIntento] = useState(0);
  const [modo, setModo] = useState<'3d' | '2d'>('3d');
  const ordenar = (o: OrdenMapa) => marco.current?.contentWindow?.postMessage(JSON.stringify(o), '*');
  const elegirRef = useRef(alElegir);
  elegirRef.current = alElegir;
  const clave = JSON.stringify(sedes);
  useEffect(() => {
    if (estado === 'listo') ordenar({ orden: 'sedes', sedes, elegida });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estado, clave]);
  useEffect(() => {
    if (estado === 'listo') ordenar({ orden: 'elegir', id: elegida });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elegida]);
  const claveGuia = JSON.stringify(guia);
  useEffect(() => {
    if (estado === 'listo') ordenar(guia ? { orden: 'guia', ...guia } : { orden: 'guia' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estado, claveGuia]);

  useEffect(() => {
    const oir = (e: MessageEvent) => {
      if (e.source !== marco.current?.contentWindow || typeof e.data !== 'string') return;
      const m = JSON.parse(e.data) as MensajeMapa;
      if (m.tipo === 'error') console.warn('Mapa del campus:', m.detalle);
            if (m.tipo === 'sede') elegirRef.current?.(m.id);
      else setEstado(m.tipo === 'listo' ? 'listo' : 'error');
    };
    window.addEventListener('message', oir);
    return () => window.removeEventListener('message', oir);
  }, []);

  if (estado === 'error') {
    return (
      <View style={estilos.marco}>
        <EstadoPantalla tipo="error" mensaje="No pudimos cargar el mapa. Revisa tu conexión y reintenta." accion={{ texto: 'Reintentar', alPresionar: () => { setEstado('cargando'); setIntento((n) => n + 1); } }} />
      </View>
    );
  }
  return (
    <>
      <View style={estilos.marco}>
        {createElement('iframe', { key: intento, ref: marco, src: url, title: 'Mapa 3D del campus USFQ Cumbayá', style: { border: 0, width: '100%', height: '100%' } })}
        {estado === 'cargando' && (
          <View style={estilos.cubierta}>
            <EstadoPantalla tipo="cargando" mensaje="Cargando el campus…" />
          </View>
        )}
      </View>
      <Controles modo={modo} alCentrar={() => ordenar({ orden: 'centrar' })} alCambiar={() => { const m = modo === '3d' ? '2d' : '3d'; setModo(m); ordenar({ orden: 'vista', modo: m }); }} />
    </>
  );
}
