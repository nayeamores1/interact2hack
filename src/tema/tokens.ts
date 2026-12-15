/**
 * Fuente de verdad de los valores visuales (Señal Neón).
 * Lo usan la app, las pruebas de contraste y el generador del brand board.
 * Sin imports: así Node puede leerlo directamente.
 */

export const colores = {
  // Paleta original del brand board oficial.
  fondo: '#050307',
  tinta: '#0B0612',
  texto: '#FFFFFF',
  textoSuave: 'rgba(255,255,255,0.64)',
  morado: '#A46CFB',
  moradoProfundo: '#5B2BB5',
  lima: '#5CF000',
  borde: 'rgba(255,255,255,0.14)',
  moradoVelo: 'rgba(164,108,251,0.08)',
  error: '#FF6B6B',
  aviso: '#FFC857',
  // Añadidos del equipo para la app.
  superficie: '#17111F',
  elevada: '#241A30',
  bordeControl: '#82758E',
  moradoPresionado: '#B98DFF',
} as const;

export const espacio = { xs: 4, s: 8, m: 12, l: 16, xl: 24, xxl: 32, xxxl: 48 } as const;

export const radio = { recto: 0, circulo: 999 } as const;

export const toque = { minimo: 48, boton: 52, barra: 72 } as const;

export const fuentes = {
  titulo: 'BigShouldersDisplay_900Black',
  subtitulo: 'BigShouldersDisplay_700Bold',
  cuerpo: 'Sora_400Regular',
  fuerte: 'Sora_600SemiBold',
} as const;

/** Tamaños en dp/pt. Big Shoulders nunca baja de 24. */
export const escala = {
  granTitulo: { fuente: 'titulo', tamano: 40, linea: 42, mayusculas: true, espaciado: 0 },
  titulo: { fuente: 'titulo', tamano: 30, linea: 32, mayusculas: true, espaciado: 0 },
  hora: { fuente: 'titulo', tamano: 28, linea: 30, mayusculas: false, espaciado: 0 },
  pieza: { fuente: 'subtitulo', tamano: 24, linea: 28, mayusculas: true, espaciado: 0 },
  destacado: { fuente: 'fuerte', tamano: 17, linea: 23, mayusculas: false, espaciado: 0 },
  cuerpo: { fuente: 'cuerpo', tamano: 16, linea: 24, mayusculas: false, espaciado: 0 },
  nota: { fuente: 'cuerpo', tamano: 13, linea: 19, mayusculas: false, espaciado: 0 },
  etiqueta: { fuente: 'fuerte', tamano: 12, linea: 16, mayusculas: true, espaciado: 1.6 },
  boton: { fuente: 'fuerte', tamano: 15, linea: 20, mayusculas: false, espaciado: 0 },
} as const;

/** Big Shoulders puede crecer como máximo 1,3×. Sora sigue la escala del sistema. */
export const escalaMaximaTitulo = 1.3;

export const movimiento = {
  nooby: 1250,
  noobyEscalaInicial: 0.12,
  noobyEscalaRebote: 1.06,
  noobyDesplazamiento: 16,
  entrada: 800,
  micro: 200,
  escalonado: 110,
  curva: [0.16, 1, 0.3, 1],
} as const;

export const medidas = { margen: 16, nooby: 240, noobyMinimo: 96, logoAncho: 200, icono: 24, iconoTrazo: 2, iniciales: 56, inicialesGrande: 96, foto: 72, fotoGrande: 160, mapaAlto: 440 } as const;
