/** Resumen FNV-1a. Solo sirve para que el modo demostración rechace una clave equivocada. No es seguridad real. */
export function resumenClave(clave: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < clave.length; i++) {
    h ^= clave.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16);
}

/** Las cuentas creadas antes de guardar el resumen aceptan cualquier clave de 8 o más. */
export function claveAceptada(clave: string, guardada: string | undefined): boolean {
  if (guardada) return resumenClave(clave) === guardada;
  return clave.length >= 8;
}
