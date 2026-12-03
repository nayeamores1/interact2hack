import { Text, type TextProps } from 'react-native';
import { colores, escala, escalaMaximaTitulo, texto, type VarianteTexto } from '../tema';

type Props = TextProps & { variante?: VarianteTexto; color?: keyof typeof colores };

export function Texto({ variante = 'cuerpo', color, style, ...resto }: Props) {
  const esTitulo = escala[variante].fuente === 'titulo' || escala[variante].fuente === 'subtitulo';
  return (
    <Text
      maxFontSizeMultiplier={esTitulo ? escalaMaximaTitulo : undefined}
      {...resto}
      style={[texto[variante], color ? { color: colores[color] } : null, style]}
    />
  );
}
