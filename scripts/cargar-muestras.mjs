// Carga el contenido de muestra en el proyecto real de Firebase, entrando como administrador.
// Pasa por las mismas reglas que la app: si una regla rechaza un dato, el script falla.
// Necesita .env y pruebas/cuentas-firebase.local.json (ninguno se sube al repositorio).
// Uso: npm run cargar-muestras
import { readFileSync } from 'node:fs';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getFirestore, terminate, writeBatch } from 'firebase/firestore';
import { contenidoDeMuestra } from '../src/datos/muestra.ts';

const raiz = new URL('../', import.meta.url);
const env = Object.fromEntries(
  readFileSync(new URL('.env', raiz), 'utf8')
    .split(/\r?\n/)
    .filter((l) => l.includes('=') && !l.startsWith('#'))
    .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]),
);
const { admin } = JSON.parse(readFileSync(new URL('pruebas/cuentas-firebase.local.json', raiz), 'utf8'));

const app = initializeApp({
  apiKey: env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  appId: env.EXPO_PUBLIC_FIREBASE_APP_ID,
});
const auth = getAuth(app);
const db = getFirestore(app);

await signInWithEmailAndPassword(auth, admin.correo, admin.clave);
for (const [coleccion, items] of Object.entries(contenidoDeMuestra)) {
  const lote = writeBatch(db);
  for (const { id, ...resto } of items) lote.set(doc(db, coleccion, id), resto);
  await lote.commit();
  console.log(`${coleccion}: ${items.length} documentos de muestra`);
}
await signOut(auth);
await terminate(db);
process.exit(0);
