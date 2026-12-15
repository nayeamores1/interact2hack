import { useMemo, useRef, useState, type ComponentType, type Ref } from 'react';
import { View } from 'react-native';
import { WebView, type WebViewMessageEvent, type WebViewProps } from 'react-native-webview';

// Los tipos de react-native-webview 14 aún no casan con los de React Native 0.88.
const Vista = WebView as unknown as ComponentType<WebViewProps & { ref?: Ref<WebView> }>;
import { htmlMapaCampus, type MensajeMapa, type OrdenMapa } from '../logica/mapaCampus';
import { EstadoPantalla } from './EstadoPantalla';
import { Controles, estilos } from './MapaControles';

interface Props {
  /** Se llama al tocar el mapa (true) y al soltarlo (false), para pausar el desplazamiento de la pantalla. */
  alInteractuar?: (activo: boolean) => void;
}

/** E9: campus USFQ en 3D. En el teléfono corre en un WebView. */
export function MapaCampus({ alInteractuar }: Props) {
  const html = useMemo(htmlMapaCampus, []);
  const vista = useRef<WebView>(null);
  const [estado, setEstado] = useState<'cargando' | 'listo' | 'error'>('cargando');
  const [intento, setIntento] = useState(0);
  const [modo, setModo] = useState<'3d' | '2d'>('3d');
  const ordenar = (o: OrdenMapa) => vista.current?.injectJavaScript(`window.ordenar && window.ordenar(${JSON.stringify(o)}); true;`);

  if (estado === 'error') {
    return (
      <View style={estilos.marco}>
        <EstadoPantalla tipo="error" mensaje="No pudimos cargar el mapa. Revisa tu conexión y reintenta." accion={{ texto: 'Reintentar', alPresionar: () => { setEstado('cargando'); setIntento((n) => n + 1); } }} />
      </View>
    );
  }
  return (
    <>
      <View style={estilos.marco} onTouchStart={() => alInteractuar?.(true)} onTouchEnd={() => alInteractuar?.(false)} onTouchCancel={() => alInteractuar?.(false)}>
        <Vista
          key={intento}
          ref={vista}
          source={{ html, baseUrl: 'https://interact2hack.local/' }}
          originWhitelist={['*']}
          style={estilos.web}
          nestedScrollEnabled
          geolocationEnabled={false}
          onMessage={(e: WebViewMessageEvent) => {
            const m = JSON.parse(e.nativeEvent.data) as MensajeMapa;
            if (m.tipo === 'error') console.warn('Mapa del campus:', m.detalle);
            setEstado(m.tipo === 'listo' ? 'listo' : 'error');
          }}
          onError={() => setEstado('error')}
        />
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
