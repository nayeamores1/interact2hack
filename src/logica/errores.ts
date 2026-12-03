const mensajes: Record<string, string> = {
  'auth/email-already-in-use': 'Ese correo ya tiene cuenta. Ingresa o recupera tu contraseña.',
  'auth/invalid-credential': 'Correo o contraseña incorrectos.',
  'auth/user-not-found': 'Correo o contraseña incorrectos.',
  'auth/wrong-password': 'Correo o contraseña incorrectos.',
  'auth/invalid-email': 'Escribe un correo válido.',
  'auth/weak-password': 'Usa una contraseña más larga.',
  'auth/too-many-requests': 'Demasiados intentos. Espera unos minutos.',
  'auth/network-request-failed': 'No hay conexión. Revisa tu red y reintenta.',
  'auth/operation-not-allowed': 'El ingreso con correo no está activado en Firebase.',
  'permission-denied': 'Tu cuenta no tiene permiso para esto.',
  unavailable: 'No hay conexión. Revisa tu red y reintenta.',
};

export function mensajeDeError(error: unknown): string {
  const codigo = (error as { code?: string } | null)?.code ?? '';
  return mensajes[codigo] ?? 'Algo no salió bien. Reintenta en un momento.';
}
