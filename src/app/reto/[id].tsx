import { useLocalSearchParams } from 'expo-router';
import { Etiqueta } from '../../components/Etiqueta';
import { EstadoPantalla } from '../../components/EstadoPantalla';
import { Lista } from '../../components/Lista';
import { Pantalla } from '../../components/Pantalla';
import { Seccion } from '../../components/Seccion';
import { Texto } from '../../components/Texto';
import { useColeccion } from '../../estado/useColeccion';
import { etiquetaCategoria } from '../../logica/formularios';

export default function DetalleReto() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const retos = useColeccion('retos');
  const reto = retos.datos?.find((r) => r.id === id);

  return (
    <Pantalla volver>
      <Lista {...retos} vacio="Este reto ya no está disponible.">
        {() =>
          !reto ? (
            <EstadoPantalla tipo="vacio" mensaje="Este reto ya no está disponible." />
          ) : (
            <>
              <Texto variante="etiqueta" color="morado">
                {etiquetaCategoria[reto.categoria]}
              </Texto>
              <Texto variante="granTitulo" accessibilityRole="header">
                {reto.titulo}
              </Texto>
              {reto.muestra && <Etiqueta texto="Muestra" />}
              <Texto>{reto.resumen}</Texto>
              <Seccion titulo="Información general">
                <Texto color={reto.detalle ? 'texto' : 'textoSuave'}>{reto.detalle ?? 'Información por confirmar.'}</Texto>
              </Seccion>
              <Seccion titulo="Novedades">
                <Texto color={reto.novedades ? 'texto' : 'textoSuave'}>{reto.novedades ?? 'Sin novedades por ahora.'}</Texto>
              </Seccion>
            </>
          )
        }
      </Lista>
    </Pantalla>
  );
}
