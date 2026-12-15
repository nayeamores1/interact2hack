import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import * as FirebaseAuth from 'firebase/auth';
import {
  addDoc,
  collection,
  connectFirestoreEmulator,
  deleteDoc,
  deleteField,
  doc,
  getCountFromServer,
  getDoc,
  getFirestore,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { Platform } from 'react-native';
import { configuracionFirebase, equipoEmuladores } from './configuracion.ts';
import { contenidoDeMuestra } from './muestra.ts';
import { ErrorVisible, type Repositorio } from './repositorio.ts';
import type { Perfil } from './tipos.ts';
import { sinVacios } from '../logica/validacion.ts';
import { mensajeDeError } from '../logica/errores.ts';
import { nombreDesdeGoogle, pedirTokenDeGoogle, salirDeGoogle } from './google.ts';

/** initializeAuth falla con «auth/already-initialized» si ya corrió: entonces se usa la sesión existente. */
function iniciarAuth(app: FirebaseApp, persistencia: (s: typeof AsyncStorage) => FirebaseAuth.Persistence) {
  try {
    return FirebaseAuth.initializeAuth(app, { persistence: persistencia(AsyncStorage) });
  } catch {
    return FirebaseAuth.getAuth(app);
  }
}

export function crearRepositorioFirebase(): Repositorio {
  // Al recargar en Expo Go el módulo se vuelve a evaluar: se reutiliza la app y la sesión ya creadas.
  const app = getApps()[0] ?? initializeApp(configuracionFirebase);
  // `getReactNativePersistence` solo existe en la compilación de React Native.
  const persistencia = (FirebaseAuth as Record<string, any>).getReactNativePersistence;
  const auth = Platform.OS === 'web' || !persistencia ? FirebaseAuth.getAuth(app) : iniciarAuth(app, persistencia);
  const db = getFirestore(app);
  if (equipoEmuladores) {
    FirebaseAuth.connectAuthEmulator(auth, `http://${equipoEmuladores}:9099`, { disableWarnings: true });
    connectFirestoreEmulator(db, equipoEmuladores, 8080);
  }

  /** Mientras se crea la cuenta, la sesión espera a que el perfil quede escrito. */
  let registroEnCurso: Promise<void> | null = null;

  async function traducir<T>(tarea: () => Promise<T>): Promise<T> {
    try {
      return await tarea();
    } catch (e) {
      throw e instanceof ErrorVisible ? e : new ErrorVisible(mensajeDeError(e));
    }
  }

  /** D19: un documento sin datos personales por cuenta, para el recuento. */
  async function asegurarRegistro(uid: string) {
    const ref = doc(db, 'registros', uid);
    if (!(await getDoc(ref)).exists()) await setDoc(ref, { creadoEn: Date.now() });
  }

  return {
    modo: 'firebase',

    observarSesion(alCambiar) {
      let soltarDocumentos: (() => void)[] = [];
      let turno = 0;
      const soltar = () => {
        soltarDocumentos.forEach((f) => f());
        soltarDocumentos = [];
      };
      const soltarAuth = FirebaseAuth.onAuthStateChanged(auth, async (usuario) => {
        const miTurno = ++turno;
        soltar();
        if (!usuario) return alCambiar(null);
        await registroEnCurso?.catch(() => undefined);
        if (miTurno !== turno) return;

        let perfil: Perfil | undefined;
        let esAdmin: boolean | undefined;
        const emitir = () => {
          if (perfil && esAdmin !== undefined) alCambiar({ uid: usuario.uid, perfil, esAdmin });
        };
        const respaldo = (): Perfil => ({ nombre: usuario.displayName ?? 'Sin nombre', correo: usuario.email ?? '' });
        soltarDocumentos = [
          onSnapshot(
            doc(db, 'usuarios', usuario.uid),
            (d) => {
              const v = d.data();
              perfil = v ? sinVacios({ nombre: v.nombre, correo: v.correo, telefono: v.telefono }) : respaldo();
              emitir();
            },
            () => {
              perfil = respaldo();
              emitir();
            },
          ),
          onSnapshot(
            doc(db, 'admins', usuario.uid),
            (d) => {
              esAdmin = d.exists();
              emitir();
            },
            () => {
              esAdmin = false;
              emitir();
            },
          ),
        ];
        asegurarRegistro(usuario.uid).catch(() => undefined);
      });
      return () => {
        turno++;
        soltar();
        soltarAuth();
      };
    },

    ingresar: (correo, clave) =>
      traducir(async () => {
        await FirebaseAuth.signInWithEmailAndPassword(auth, correo.trim(), clave);
      }),

    ingresarConGoogle: () =>
      traducir(async () => {
        const token = await pedirTokenDeGoogle();
        if (!token) return;
        let terminar = () => {};
        registroEnCurso = new Promise<void>((resolver) => (terminar = resolver));
        try {
          const { user } = await FirebaseAuth.signInWithCredential(auth, FirebaseAuth.GoogleAuthProvider.credential(token));
          const perfil = doc(db, 'usuarios', user.uid);
          const existe = await getDoc(perfil).then((d) => d.exists()).catch(() => true);
          if (!existe && user.email) {
            // Primera vez con Google: mismo perfil y registro que Crear cuenta (D4, D19).
            const creadoEn = Date.now();
            const lote = writeBatch(db);
            lote.set(perfil, { nombre: nombreDesdeGoogle(user.displayName, user.email), correo: user.email, creadoEn });
            lote.set(doc(db, 'registros', user.uid), { creadoEn });
            await lote.commit().catch(() => undefined);
          }
        } finally {
          terminar();
        }
      }),

    registrar: ({ nombre, correo, clave, telefono }) =>
      traducir(async () => {
        let terminar = () => {};
        registroEnCurso = new Promise<void>((resolver) => (terminar = resolver));
        try {
          const { user } = await FirebaseAuth.createUserWithEmailAndPassword(auth, correo, clave);
          const creadoEn = Date.now();
          const lote = writeBatch(db);
          lote.set(doc(db, 'usuarios', user.uid), sinVacios({ nombre, correo: user.email ?? correo, telefono, creadoEn }));
          lote.set(doc(db, 'registros', user.uid), { creadoEn });
          // Si el perfil falla, la cuenta ya existe: se completa luego desde Perfil.
          await lote.commit().catch(() => undefined);
          await FirebaseAuth.updateProfile(user, { displayName: nombre }).catch(() => undefined);
        } finally {
          terminar();
        }
      }),

    recuperar: (correo) => traducir(() => FirebaseAuth.sendPasswordResetEmail(auth, correo.trim())),
    salir: () =>
      traducir(async () => {
        await salirDeGoogle();
        await FirebaseAuth.signOut(auth);
      }),

    guardarPerfil: (sesion, { nombre, telefono }) =>
      traducir(async () => {
        const ref = doc(db, 'usuarios', sesion.uid);
        if ((await getDoc(ref)).exists()) {
          await updateDoc(ref, { nombre, telefono: telefono || deleteField() });
        } else {
          await setDoc(ref, sinVacios({ nombre, telefono, correo: sesion.perfil.correo, creadoEn: Date.now() }));
        }
      }),

    observar(coleccion, esAdmin, alCambiar, alFallar) {
      const base = collection(db, coleccion);
      const consulta = coleccion === 'retos' && !esAdmin ? query(base, where('publicado', '==', true)) : base;
      return onSnapshot(
        consulta,
        { includeMetadataChanges: true },
        (foto) => {
          // Vacío desde la copia local todavía no significa «no hay nada».
          if (foto.empty && foto.metadata.fromCache) return;
          alCambiar({
            datos: foto.docs.map((d) => ({ ...d.data(), id: d.id })) as never,
            desactualizado: foto.metadata.fromCache,
          });
        },
        (e) => alFallar(new ErrorVisible(mensajeDeError(e))),
      );
    },

    guardar: (coleccion, item, id) =>
      traducir(async () => {
        if (id) await setDoc(doc(db, coleccion, id), item as object);
        else await addDoc(collection(db, coleccion), item as object);
      }),

    borrar: (coleccion, id) => traducir(() => deleteDoc(doc(db, coleccion, id))),

    observarRuta(uid, alCambiar, alFallar) {
      let entregada = false;
      return onSnapshot(
        collection(db, 'usuarios', uid, 'ruta'),
        { includeMetadataChanges: true },
        (foto) => {
          // Antes de la primera lectura, un vacío local no dice nada. Después, sí: se quitó todo.
          if (!entregada && foto.empty && foto.metadata.fromCache) return;
          entregada = true;
          alCambiar({
            datos: foto.docs.map((d) => ({ id: d.id, titulo: d.data().titulo, guardadaEn: d.data().guardadaEn })),
            desactualizado: foto.metadata.fromCache,
          });
        },
        (e) => alFallar(new ErrorVisible(mensajeDeError(e))),
      );
    },

    guardarEnRuta: (uid, { id, titulo }) => traducir(() => setDoc(doc(db, 'usuarios', uid, 'ruta', id), { titulo, guardadaEn: Date.now() })),

    quitarDeRuta: (uid, actividadId) => traducir(() => deleteDoc(doc(db, 'usuarios', uid, 'ruta', actividadId))),

    contarCuentas: () => traducir(async () => (await getCountFromServer(collection(db, 'registros'))).data().count),

    cargarMuestras: (coleccion) =>
      traducir(async () => {
        const lote = writeBatch(db);
        for (const { id, ...resto } of contenidoDeMuestra[coleccion]) lote.set(doc(db, coleccion, id), resto);
        await lote.commit();
      }),
  };
}
