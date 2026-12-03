// Crea la cuenta administradora de prueba y carga las muestras en los emuladores LOCALES.
// Uso (con `npm run emuladores` en otra terminal): npm run emuladores:preparar
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment } from '@firebase/rules-unit-testing';
import { doc, setDoc } from 'firebase/firestore';
import { contenidoDeMuestra } from '../src/datos/muestra.ts';

const proyecto = 'demo-interact2hack';
const { admin } = JSON.parse(readFileSync(new URL('../pruebas/cuentas-de-prueba.json', import.meta.url), 'utf8'));

const respuesta = await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: admin.correo, password: admin.clave, returnSecureToken: true }),
});
const cuenta = await respuesta.json();
if (!cuenta.localId) throw new Error(`No se pudo crear la cuenta: ${cuenta.error?.message}. Reinicia los emuladores.`);

const entorno = await initializeTestEnvironment({ projectId: proyecto, firestore: { host: '127.0.0.1', port: 8080 } });
await entorno.withSecurityRulesDisabled(async (contexto) => {
  const db = contexto.firestore();
  const creadoEn = Date.now();
  await setDoc(doc(db, 'admins', cuenta.localId), {});
  await setDoc(doc(db, 'usuarios', cuenta.localId), { nombre: admin.nombre, correo: admin.correo, creadoEn });
  await setDoc(doc(db, 'registros', cuenta.localId), { creadoEn });
  for (const [coleccion, lista] of Object.entries(contenidoDeMuestra)) {
    for (const { id, ...datos } of lista) await setDoc(doc(db, coleccion, id), datos);
  }
});
await entorno.cleanup();
console.log('Emuladores listos. Las credenciales están en pruebas/cuentas-de-prueba.json.');
