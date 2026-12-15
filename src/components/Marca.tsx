import { Image, StyleSheet } from 'react-native';
import { espacio, medidas } from '../tema';

const archivo = require('../../assets/marca/logo-i2h-v2.png');
const proporcion = 1200 / 364;

/** Logo original, sin recolorear ni deformar. */
export function Marca({ ancho = medidas.logoAncho }: { ancho?: number }) {
  return (
    <Image
      source={archivo}
      accessibilityRole="image"
      accessibilityLabel="Interact2Hack"
      resizeMode="contain"
      style={[estilos.logo, { width: ancho, height: ancho / proporcion }]}
    />
  );
}

const estilos = StyleSheet.create({ logo: { margin: espacio.s } });
