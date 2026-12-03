/** Contraste WCAG 2.1. Admite #RRGGBB y rgba() sobre un fondo opaco. */
type RGB = [number, number, number];

function leer(color: string, fondo?: RGB): RGB {
  if (color.startsWith('#')) {
    return [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)) as RGB;
  }
  const [r, g, b, a = 1] = color.replace(/rgba?\(|\)/g, '').split(',').map(Number);
  if (!fondo) throw new Error('Un color translúcido necesita fondo');
  return [r, g, b].map((c, i) => c * a + fondo[i] * (1 - a)) as RGB;
}

function luminancia(rgb: RGB): number {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contraste(frente: string, fondo: string): number {
  const base = leer(fondo);
  const a = luminancia(leer(frente, base));
  const b = luminancia(base);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/** Pares de texto admitidos en la interfaz: [texto, fondo]. */
export const paresDeTexto = [
  ['texto', 'fondo'],
  ['texto', 'superficie'],
  ['texto', 'elevada'],
  ['texto', 'moradoProfundo'],
  ['textoSuave', 'fondo'],
  ['textoSuave', 'superficie'],
  ['textoSuave', 'elevada'],
  ['morado', 'fondo'],
  ['morado', 'superficie'],
  ['lima', 'fondo'],
  ['lima', 'superficie'],
  ['lima', 'elevada'],
  ['error', 'fondo'],
  ['error', 'superficie'],
  ['aviso', 'fondo'],
  ['aviso', 'superficie'],
  ['aviso', 'elevada'],
  ['tinta', 'morado'],
  ['tinta', 'moradoPresionado'],
  ['tinta', 'lima'],
] as const;
