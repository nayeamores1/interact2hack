import type { Anuncio } from '../datos/tipos.ts';

/** Urgentes primero; dentro de cada grupo, el más nuevo primero. */
export function ordenarAnuncios(lista: Anuncio[]): Anuncio[] {
  return [...lista].sort((a, b) => Number(b.urgente) - Number(a.urgente) || b.publicadoEn - a.publicadoEn);
}
