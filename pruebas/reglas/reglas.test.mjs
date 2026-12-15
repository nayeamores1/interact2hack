// Reglas de seguridad contra el emulador local: `npm run test:reglas`.
import { after, before, beforeEach, test } from 'node:test';
import { readFileSync } from 'node:fs';
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';
import { collection, deleteDoc, doc, getCountFromServer, getDoc, getDocs, query, setDoc, updateDoc, where } from 'firebase/firestore';
import { contenidoDeMuestra } from '../../src/datos/muestra.ts';

let entorno;
before(async () => {
  entorno = await initializeTestEnvironment({
    projectId: 'demo-interact2hack',
    firestore: { rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8080 },
  });
});
after(() => entorno.cleanup());
beforeEach(async () => {
  await entorno.clearFirestore();
  await entorno.withSecurityRulesDisabled(async (c) => {
    const db = c.firestore();
    await setDoc(doc(db, 'admins/jefa'), {});
    await setDoc(doc(db, 'usuarios/bea'), { nombre: 'Bea', correo: 'bea@demo.test', creadoEn: 1 });
    await setDoc(doc(db, 'retos/visible'), { ...sinId(contenidoDeMuestra.retos[0]) });
    await setDoc(doc(db, 'retos/oculto'), { ...sinId(contenidoDeMuestra.retos[1]), publicado: false });
  });
});

const sinId = ({ id, ...resto }) => resto;
const como = (uid) => entorno.authenticatedContext(uid, { email: `${uid}@demo.test` }).firestore();
const anonimo = () => entorno.unauthenticatedContext().firestore();

test('D2: sin sesión no se lee el contenido', async () => {
  await assertFails(getDocs(collection(anonimo(), 'agenda')));
  await assertFails(getDocs(collection(anonimo(), 'sedes')));
  await assertSucceeds(getDocs(collection(como('ana'), 'agenda')));
});

test('una cuenta general no escribe contenido', async () => {
  for (const c of ['agenda', 'sedes', 'anuncios', 'aliados', 'retos']) {
    await assertFails(setDoc(doc(como('ana'), c, 'x'), sinId(contenidoDeMuestra[c][0])));
  }
});

test('D5, D13, D16: el administrador publica todo el contenido de muestra', async () => {
  for (const [c, lista] of Object.entries(contenidoDeMuestra)) {
    for (const item of lista) await assertSucceeds(setDoc(doc(como('jefa'), c, item.id), sinId(item)));
  }
});

test('retos sin publicar: solo el administrador', async () => {
  await assertFails(getDocs(collection(como('ana'), 'retos')));
  await assertSucceeds(getDocs(query(collection(como('ana'), 'retos'), where('publicado', '==', true))));
  await assertFails(getDoc(doc(como('ana'), 'retos/oculto')));
  await assertSucceeds(getDocs(collection(como('jefa'), 'retos')));
});

test('D15: nadie se convierte en administrador', async () => {
  await assertFails(setDoc(doc(como('ana'), 'admins/ana'), {}));
  await assertFails(setDoc(doc(como('jefa'), 'admins/ana'), {}));
  await assertFails(getDoc(doc(como('ana'), 'admins/jefa')));
});

test('D14: los perfiles son privados, también para el administrador', async () => {
  await assertFails(getDoc(doc(como('ana'), 'usuarios/bea')));
  await assertFails(getDoc(doc(como('jefa'), 'usuarios/bea')));
  await assertFails(getDocs(collection(como('jefa'), 'usuarios')));
  await assertFails(updateDoc(doc(como('ana'), 'usuarios/bea'), { nombre: 'Otra' }));
  await assertSucceeds(getDoc(doc(como('bea'), 'usuarios/bea')));
});

test('D4: el perfil propio admite solo los datos pactados', async () => {
  const ref = doc(como('ana'), 'usuarios/ana');
  const perfil = { nombre: 'Ana', correo: 'ana@demo.test', creadoEn: 2 };
  await assertFails(setDoc(ref, { ...perfil, correo: 'otra@demo.test' }));
  await assertFails(setDoc(ref, { ...perfil, rol: 'admin' }));
  await assertSucceeds(setDoc(ref, perfil));
  await assertSucceeds(updateDoc(ref, { nombre: 'Ana María', telefono: '099 000 0000' }));
  await assertFails(updateDoc(ref, { correo: 'otra@demo.test' }));
});

test('D10: no se guarda un contacto sin autorización', async () => {
  const ficha = { ...sinId(contenidoDeMuestra.aliados[1]), contacto: '099 000 0000' };
  await assertFails(setDoc(doc(como('jefa'), 'aliados/m'), ficha));
  await assertSucceeds(setDoc(doc(como('jefa'), 'aliados/m'), { ...ficha, contactoAutorizado: true }));
});

test('E9: la posición de una sede está dentro del campus', async () => {
  const sede = sinId(contenidoDeMuestra.sedes[0]);
  await assertSucceeds(setDoc(doc(como('jefa'), 'sedes/e9'), sede));
  await assertFails(setDoc(doc(como('jefa'), 'sedes/e9'), { ...sede, lat: 40.4 }));
});

test('E8: una ficha guarda organización y sitio web https', async () => {
  const ficha = sinId(contenidoDeMuestra.aliados[0]);
  await assertSucceeds(setDoc(doc(como('jefa'), 'aliados/e8'), ficha));
  await assertFails(setDoc(doc(como('jefa'), 'aliados/e8'), { ...ficha, sitioUrl: 'http://example.com' }));
});

test('E11: una ficha guarda la foto https', async () => {
  const ficha = sinId(contenidoDeMuestra.aliados[1]);
  await assertSucceeds(setDoc(doc(como('jefa'), 'aliados/e11'), ficha));
  await assertFails(setDoc(doc(como('jefa'), 'aliados/e11'), { ...ficha, fotoUrl: 'http://example.com/a.png' }));
});

test('D11: la imagen de un anuncio es un solo enlace https', async () => {
  const anuncio = sinId(contenidoDeMuestra.anuncios[0]);
  await assertFails(setDoc(doc(como('jefa'), 'anuncios/n'), { ...anuncio, imagenUrl: 'http://x' }));
  await assertFails(setDoc(doc(como('jefa'), 'anuncios/n'), { ...anuncio, video: 'https://x' }));
});

test('E1: Mi ruta la leen y cambian solo sus dueños', async () => {
  const ref = (quien) => doc(como(quien), 'usuarios/ana/ruta/a1');
  const guardada = { titulo: 'Bienvenida', guardadaEn: 5 };
  await assertSucceeds(setDoc(ref('ana'), guardada));
  await assertSucceeds(setDoc(ref('ana'), guardada));
  await assertSucceeds(getDocs(collection(como('ana'), 'usuarios/ana/ruta')));
  for (const otra of ['bea', 'jefa']) {
    await assertFails(getDoc(ref(otra)));
    await assertFails(getDocs(collection(como(otra), 'usuarios/ana/ruta')));
    await assertFails(setDoc(ref(otra), guardada));
    await assertFails(deleteDoc(ref(otra)));
  }
  await assertFails(getDocs(collection(anonimo(), 'usuarios/ana/ruta')));
  await assertSucceeds(deleteDoc(ref('ana')));
});

test('E6: una selección no guarda cupos, asistencia ni otros datos', async () => {
  const ref = doc(como('ana'), 'usuarios/ana/ruta/a1');
  await assertFails(setDoc(ref, { titulo: 'Bienvenida', guardadaEn: 5, cupo: true }));
  await assertFails(setDoc(ref, { titulo: '', guardadaEn: 5 }));
  await assertFails(setDoc(ref, { titulo: 'Bienvenida' }));
});

test('D19: la cuenta administradora también crea su propio registro', async () => {
  await assertSucceeds(getDoc(doc(como('jefa'), 'registros/jefa')));
  await assertSucceeds(setDoc(doc(como('jefa'), 'registros/jefa'), { creadoEn: 4 }));
});

test('D19: solo el administrador cuenta las cuentas', async () => {
  await assertSucceeds(setDoc(doc(como('ana'), 'registros/ana'), { creadoEn: 3 }));
  await assertFails(setDoc(doc(como('ana'), 'registros/falsa'), { creadoEn: 3 }));
  await assertFails(getCountFromServer(collection(como('ana'), 'registros')));
  await assertSucceeds(getCountFromServer(collection(como('jefa'), 'registros')));
});
