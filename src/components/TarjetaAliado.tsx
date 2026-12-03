import { Image, StyleSheet, View } from 'react-native';
import type { Aliado } from '../datos/tipos';
import { etiquetaTipo } from '../logica/formularios';
import { colores, espacio } from '../tema';
import { Etiqueta } from './Etiqueta';
import { Texto } from './Texto';

export function TarjetaAliado({ aliado }: { aliado: Aliado }) {
  return (
    <View style={estilos.base}>
      <View style={estilos.etiquetas}>
        <Etiqueta texto={etiquetaTipo[aliado.tipo]} />
        {aliado.muestra && <Etiqueta texto="Muestra" />}
      </View>
      {aliado.logoUrl && (
        <Image source={{ uri: aliado.logoUrl }} resizeMode="contain" accessibilityLabel={`Logo de ${aliado.nombre}`} style={estilos.logo} />
      )}
      <Texto variante="pieza">{aliado.nombre}</Texto>
      {aliado.especialidad && (
        <Texto variante="destacado" color="morado">
          {aliado.especialidad}
        </Texto>
      )}
      <Texto variante="nota" color="textoSuave">
        {aliado.descripcion}
      </Texto>
      {aliado.contactoAutorizado && aliado.contacto && <Texto selectable>Contacto autorizado: {aliado.contacto}</Texto>}
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { backgroundColor: colores.superficie, borderWidth: 1, borderColor: colores.borde, padding: espacio.l, gap: espacio.s },
  etiquetas: { flexDirection: 'row', flexWrap: 'wrap', gap: espacio.s },
  logo: { width: '100%', height: 72 },
});
