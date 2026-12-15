// Pruebas de reglas contra el proyecto REAL de Firebase (no emuladores).
// Crea una cuenta temporal, comprueba los permisos y la borra al final.
// No toca el contenido ni el total de cuentas. Necesita .env (no se sube).
// Uso: npm run test:produccion
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { initializeApp } from 'firebase/app';
import { createUserWithEmailAndPassword, deleteUser, getAuth, signOut } from 'firebase/auth';
import { collection, deleteDoc, doc, getCountFromServer, getDoc, getDocs, getFirestore, setDoc, terminate } from 'firebase/firestore';

const env = Object.fromEntries(
  readFileSync(new URL('../../.env', import.meta.url), 'utf8')
    .split(/\r?\n/)
    .filter((l) => l.includes('=') && !l.startsWith('#'))
    .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]),
);
const app = initializeApp({
  apiKey: env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  appId: env.EXPO_PUBLIC_FIREBASE_APP_ID,
});
const auth = getAuth(app);
const db = getFirestore(app);
const negado = (promesa) => assert.rejects(promesa, (e) => e.code === 'permission-denied');
let uid;

test('D2: sin sesión no se lee el contenido', async () => {
  for (const c of ['agenda', 'retos', 'sedes', 'anuncios', 'aliados']) await negado(getDocs(collection(db, c)));
});


test('cuenta general: crear, leer contenido y no escribirlo', async (t) => {
  const correo = `prueba-${randomBytes(4).toString('hex')}@interact2hack.test`;
  const { user } = await createUserWithEmailAndPassword(auth, correo, randomBytes(12).toString('base64url'));
  uid = user.uid;

  await t.test('lee la agenda publicada', async () => {
    assert.ok((await getDocs(collection(db, 'agenda'))).size >= 0);
  });
  await t.test('no escribe contenido', async () => {
    await negado(setDoc(doc(db, 'agenda', 'intruso'), { titulo: 'x', fecha: '2027-02-19', inicio: '10:00', muestra: true }));
    await negado(setDoc(doc(db, 'anuncios', 'intruso'), { titulo: 'x', texto: 'x', publicadoEn: 1, urgente: false }));
  });
  await t.test('D15: no se convierte en administrador', async () => {
    await negado(setDoc(doc(db, 'admins', uid), { rol: 'administrador' }));
  });
  await t.test('D14: no lista perfiles ajenos', async () => {
    await negado(getDocs(collection(db, 'usuarios')));
  });
  await t.test('D4: guarda su perfil con los datos pactados y nada más', async () => {
    await setDoc(doc(db, 'usuarios', uid), { nombre: 'Prueba', correo, creadoEn: Date.now() });
    assert.equal((await getDoc(doc(db, 'usuarios', uid))).data().nombre, 'Prueba');
    await negado(setDoc(doc(db, 'usuarios', uid), { nombre: 'Prueba', correo, creadoEn: Date.now(), esAdmin: true }));
  });
  await t.test('E1: Mi ruta propia sí, ajena no', async () => {
    await setDoc(doc(db, 'usuarios', uid, 'ruta', 'a1'), { titulo: 'Bienvenida', guardadaEn: Date.now() });
    await negado(setDoc(doc(db, 'usuarios', 'otra-cuenta', 'ruta', 'a1'), { titulo: 'x', guardadaEn: 1 }));
    await deleteDoc(doc(db, 'usuarios', uid, 'ruta', 'a1'));
  });
  await t.test('E6: una selección no guarda cupos ni asistencia', async () => {
    await negado(setDoc(doc(db, 'usuarios', uid, 'ruta', 'a2'), { titulo: 'x', guardadaEn: 1, asistencia: true }));
  });
  await t.test('D19: una cuenta general no cuenta las cuentas', async () => {
    await negado(getCountFromServer(collection(db, 'registros')));
  });
});

after(async () => {
  if (auth.currentUser) {
    await deleteDoc(doc(db, 'usuarios', auth.currentUser.uid)).catch(() => undefined);
    await deleteUser(auth.currentUser).catch(() => signOut(auth));
  }
  await terminate(db);
});
