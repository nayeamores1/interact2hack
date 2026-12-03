import type { TextStyle } from 'react-native';
import { escala, fuentes, colores } from './tokens';

export * from './tokens';

export type VarianteTexto = keyof typeof escala;

export const texto = Object.fromEntries(
  Object.entries(escala).map(([nombre, v]) => [
    nombre,
    {
      fontFamily: fuentes[v.fuente],
      fontSize: v.tamano,
      lineHeight: v.linea,
      letterSpacing: v.espaciado,
      textTransform: v.mayusculas ? 'uppercase' : 'none',
      color: colores.texto,
    },
  ]),
) as Record<VarianteTexto, TextStyle>;
