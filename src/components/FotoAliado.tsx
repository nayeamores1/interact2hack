import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import type { Aliado } from '../datos/tipos';
import { colores, medidas } from '../tema';
import { Iniciales } from './Iniciales';

/**
 * E11: vista previa de la foto (mentores y jueces) o del logo (auspiciantes).
 * Sin enlace, o si la imagen no carga, muestra las iniciales.
 */
export function FotoAliado({ aliado, grande }: { aliado: Aliado; grande?: boolean }) {
  const [fallo, setFallo] = useState(false);
  const url = aliado.tipo === 'auspiciante' ? aliado.logoUrl : (aliado.fotoUrl ?? aliado.logoUrl);
  const lado = grande ? medidas.fotoGrande : medidas.foto;
  if (!url || fallo) return <Iniciales nombre={aliado.nombre} tipo={aliado.tipo} lado={lado} grande={grande} />;
  return (
    <View style={[estilos.marco, { width: lado, height: lado }, aliado.tipo === 'mentor' ? estilos.mentor : estilos.otro]}>
      <Image
        source={{ uri: url }}
        resizeMode={aliado.tipo === 'auspiciante' ? 'contain' : 'cover'}
        onError={() => setFallo(true)}
        accessibilityLabel={aliado.tipo === 'auspiciante' ? `Logo de ${aliado.nombre}` : `Foto de ${aliado.nombre}`}
        style={estilos.imagen}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  marco: { borderWidth: 2, backgroundColor: colores.elevada, overflow: 'hidden' },
  mentor: { borderColor: colores.lima },
  otro: { borderColor: colores.morado },
  imagen: { width: '100%', height: '100%' },
});
