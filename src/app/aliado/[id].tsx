import { useLocalSearchParams } from 'expo-router';
import { Image, Linking, StyleSheet, View } from 'react-native';
import { Boton } from '../../components/Boton';
import { Etiqueta } from '../../components/Etiqueta';
import { EstadoPantalla } from '../../components/EstadoPantalla';
import { Iniciales } from '../../components/Iniciales';
import { Lista } from '../../components/Lista';
import { Pantalla } from '../../components/Pantalla';
import { Seccion } from '../../components/Seccion';
import { Texto } from '../../components/Texto';
import { useColeccion } from '../../estado/useColeccion';
import { etiquetaTipo } from '../../logica/formularios';
import { espacio, medidas } from '../../tema';

export default function DetalleAliado() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const aliados = useColeccion('aliados');
  const aliado = aliados.datos?.find((a) => a.id === id);

  return (
    <Pantalla volver>
      <Lista {...aliados} vacio="Esta ficha ya no está disponible.">
        {() =>
          !aliado ? (
            <EstadoPantalla tipo="vacio" mensaje="Esta ficha ya no está disponible." />
          ) : (
            <>
              <View style={estilos.cabecera}>
                {aliado.logoUrl ? (
                  <Image source={{ uri: aliado.logoUrl }} resizeMode="contain" accessibilityLabel={`Logo de ${aliado.nombre}`} style={estilos.logo} />
                ) : (
                  <Iniciales nombre={aliado.nombre} tipo={aliado.tipo} grande />
                )}
                <View style={estilos.etiquetas}>
                  <Etiqueta texto={etiquetaTipo[aliado.tipo]} />
                  {aliado.muestra && <Etiqueta texto="Muestra" />}
                </View>
              </View>
              <Texto variante="granTitulo" accessibilityRole="header">
                {aliado.nombre}
              </Texto>
              {aliado.especialidad && (
                <Texto variante="destacado" color="lima">
                  {aliado.especialidad}
                </Texto>
              )}
              {aliado.organizacion && (
                <Texto variante="destacado" color="morado">
                  {aliado.organizacion}
                </Texto>
              )}
              <Seccion titulo={aliado.tipo === 'auspiciante' ? 'Qué aporta' : 'Cómo te ayuda'}>
                <Texto>{aliado.descripcion}</Texto>
              </Seccion>
              <Seccion titulo="Contacto">
                {/* D10: el contacto solo se muestra si está autorizado. */}
                {aliado.contactoAutorizado && aliado.contacto ? (
                  <Texto selectable>{aliado.contacto}</Texto>
                ) : (
                  <Texto color="textoSuave">{aliado.tipo === 'auspiciante' ? 'Sin contacto público.' : 'Búscalo en el evento: no publicó su contacto.'}</Texto>
                )}
                {aliado.sitioUrl && <Boton texto="Abrir sitio web" variante="secundario" alPresionar={() => Linking.openURL(aliado.sitioUrl!)} />}
              </Seccion>
            </>
          )
        }
      </Lista>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  cabecera: { flexDirection: 'row', alignItems: 'flex-end', gap: espacio.m },
  logo: { width: medidas.inicialesGrande, height: medidas.inicialesGrande },
  etiquetas: { flexDirection: 'row', flexWrap: 'wrap', gap: espacio.s, flex: 1 },
});
