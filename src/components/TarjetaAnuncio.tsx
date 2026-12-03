import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import type { Anuncio } from '../datos/tipos';
import { fechaCorta } from '../logica/tiempo';
import { colores, espacio } from '../tema';
import { Etiqueta } from './Etiqueta';
import { Texto } from './Texto';

export function TarjetaAnuncio({ anuncio }: { anuncio: Anuncio }) {
  const [falloImagen, setFalloImagen] = useState(false);
  return (
    <View style={[estilos.base, anuncio.urgente && estilos.urgente]}>
      <Etiqueta texto={anuncio.urgente ? '! Urgente' : 'Aviso'} tono={anuncio.urgente ? 'aviso' : 'neutro'} />
      <Texto variante="pieza">{anuncio.titulo}</Texto>
      <Texto variante="nota" color="textoSuave">
        {fechaCorta(anuncio.publicadoEn)}
      </Texto>
      <Texto>{anuncio.texto}</Texto>
      {anuncio.imagenUrl &&
        (falloImagen ? (
          <Texto variante="nota" color="textoSuave">
            La imagen no se pudo cargar.
          </Texto>
        ) : (
          <Image
            source={{ uri: anuncio.imagenUrl }}
            onError={() => setFalloImagen(true)}
            resizeMode="contain"
            accessibilityLabel={`Imagen del anuncio ${anuncio.titulo}`}
            style={estilos.imagen}
          />
        ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { backgroundColor: colores.superficie, borderWidth: 1, borderColor: colores.borde, padding: espacio.l, gap: espacio.s },
  urgente: { borderLeftWidth: 6, borderLeftColor: colores.aviso },
  imagen: { width: '100%', aspectRatio: 16 / 9, backgroundColor: colores.fondo },
});
