import type { DatosRegistro } from '../datos/tipos.ts';

export type Errores<T> = Partial<Record<keyof T, string>>;

const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function errorNombre(nombre: string): string | undefined {
  const n = nombre.trim().length;
  if (n < 2) return 'Escribe tu nombre (mínimo 2 letras).';
  if (n > 80) return 'Usa 80 caracteres o menos.';
}

export function errorCorreo(correo: string): string | undefined {
  if (!correoValido.test(correo.trim())) return 'Escribe un correo como nombre@dominio.com.';
}

export function errorClave(clave: string): string | undefined {
  if (clave.length < 8) return 'La contraseña necesita 8 caracteres o más.';
}

export function errorTelefono(telefono = ''): string | undefined {
  const t = telefono.trim();
  if (!t) return;
  const digitos = t.replace(/\D/g, '').length;
  if (!/^\+?[\d\s-]+$/.test(t) || digitos < 7 || digitos > 15) {
    return 'Usa de 7 a 15 dígitos, o deja el campo vacío.';
  }
}

export function sinVacios<T extends object>(objeto: T): T {
  return Object.fromEntries(Object.entries(objeto).filter(([, v]) => v !== undefined && v !== '')) as T;
}

export function validarRegistro(d: DatosRegistro) {
  const errores: Errores<DatosRegistro> = sinVacios({
    nombre: errorNombre(d.nombre),
    correo: errorCorreo(d.correo),
    clave: errorClave(d.clave),
    telefono: errorTelefono(d.telefono),
  });
  const datos: DatosRegistro = sinVacios({
    nombre: d.nombre.trim(),
    correo: d.correo.trim().toLowerCase(),
    clave: d.clave,
    telefono: d.telefono?.trim(),
  });
  return { datos, errores, valido: Object.keys(errores).length === 0 };
}
