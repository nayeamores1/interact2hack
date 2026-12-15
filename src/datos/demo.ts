/**
 * Modo demostración: se usa cuando no hay configuración de Firebase.
 * Guarda en el teléfono. De la contraseña guarda solo un resumen, para rechazar
 * una clave equivocada. No da seguridad real: eso lo hace Firebase.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { contenidoDeMuestra } from './muestra.ts';
import { ErrorVisible, type Repositorio } from './repositorio.ts';
import type { Guardada, NombreColeccion, Perfil, Sesion } from './tipos.ts';
import { claveAceptada, resumenClave } from '../logica/claves.ts';
import { sinVacios } from '../logica/validacion.ts';

export const adminDeMuestra = { correo: 'admin@demo.test', clave: 'demo-admin-2027' };

interface Estado {
  cuentas: Record<string, Perfil>;
  activa: string | null;
  contenido: typeof contenidoDeMuestra;
  /** Resumen de la contraseña de cada cuenta. */
  claves: Record<string, string>;
  /** Mi ruta, por cuenta. */
  rutas: Record<string, Guardada[]>;
}

const llave = 'i2h-demo-v1';
const inicial = (): Estado => ({
  cuentas: { [adminDeMuestra.correo]: { nombre: 'Administración de muestra', correo: adminDeMuestra.correo } },
  activa: null,
  claves: {},
  contenido: JSON.parse(JSON.stringify(contenidoDeMuestra)),
  rutas: {},
});

let estado = inicial();
const oyentes = new Set<() => void>();

const cargado: Promise<void> = AsyncStorage.getItem(llave)
  .then((texto) => {
    if (texto) estado = { ...inicial(), ...JSON.parse(texto) };
  })
  .catch(() => undefined);

function cambiar(mutar: () => void) {
  mutar();
  oyentes.forEach((f) => f());
  AsyncStorage.setItem(llave, JSON.stringify(estado)).catch(() => undefined);
}

function suscribir(emitir: () => void) {
  let vivo = true;
  const oyente = () => vivo && emitir();
  cargado.then(() => {
    if (!vivo) return;
    oyentes.add(oyente);
    emitir();
  });
  return () => {
    vivo = false;
    oyentes.delete(oyente);
  };
}

function sesionActual(): Sesion | null {
  const perfil = estado.activa ? estado.cuentas[estado.activa] : undefined;
  if (!perfil) return null;
  return { uid: perfil.correo, perfil, esAdmin: perfil.correo === adminDeMuestra.correo };
}

export const repositorioDemo: Repositorio = {
  modo: 'demo',
  observarSesion: (alCambiar) => suscribir(() => alCambiar(sesionActual())),

  async ingresar(correo, clave) {
    await cargado;
    const c = correo.trim().toLowerCase();
    const claveCorrecta = c === adminDeMuestra.correo ? clave === adminDeMuestra.clave : claveAceptada(clave, estado.claves[c]);
    if (!estado.cuentas[c] || !claveCorrecta) throw new ErrorVisible('Correo o contraseña incorrectos.');
    cambiar(() => (estado.activa = c));
  },

  async ingresarConGoogle() {
    throw new ErrorVisible('Google funciona solo con Firebase, no en el modo demostración.');
  },

  async registrar({ nombre, correo, clave, telefono }) {
    await cargado;
    if (estado.cuentas[correo]) throw new ErrorVisible('Ese correo ya tiene cuenta. Ingresa o recupera tu contraseña.');
    cambiar(() => {
      estado.cuentas[correo] = sinVacios({ nombre, correo, telefono });
      estado.claves = { ...estado.claves, [correo]: resumenClave(clave) };
      estado.activa = correo;
    });
  },

  async recuperar() {
    throw new ErrorVisible('En modo demostración no se envían correos.');
  },

  async salir() {
    cambiar(() => (estado.activa = null));
  },

  async guardarPerfil(sesion, { nombre, telefono }) {
    cambiar(() => (estado.cuentas[sesion.uid] = sinVacios({ nombre, telefono, correo: sesion.perfil.correo })));
  },

  observar(coleccion, esAdmin, alCambiar) {
    return suscribir(() => {
      let datos = [...estado.contenido[coleccion]];
      if (coleccion === 'retos' && !esAdmin) datos = datos.filter((r) => 'publicado' in r && r.publicado);
      alCambiar({ datos: datos as never, desactualizado: false });
    });
  },

  async guardar(coleccion, item, id) {
    const lista = estado.contenido[coleccion] as unknown as { id: string }[];
    const nuevo = { ...item, id: id ?? `${coleccion}-${Date.now().toString(36)}` };
    cambiar(() => {
      const i = lista.findIndex((x) => x.id === id);
      if (i >= 0) lista[i] = nuevo;
      else lista.push(nuevo);
    });
  },

  async borrar(coleccion: NombreColeccion, id) {
    cambiar(() => {
      const lista = estado.contenido[coleccion] as { id: string }[];
      estado.contenido = { ...estado.contenido, [coleccion]: lista.filter((x) => x.id !== id) };
    });
  },

  observarRuta: (uid, alCambiar) => suscribir(() => alCambiar({ datos: [...(estado.rutas[uid] ?? [])], desactualizado: false })),

  async guardarEnRuta(uid, { id, titulo }) {
    await cargado;
    const lista = estado.rutas[uid] ?? [];
    if (lista.some((g) => g.id === id)) return;
    cambiar(() => (estado.rutas[uid] = [...lista, { id, titulo, guardadaEn: Date.now() }]));
  },

  async quitarDeRuta(uid, actividadId) {
    await cargado;
    cambiar(() => (estado.rutas[uid] = (estado.rutas[uid] ?? []).filter((g) => g.id !== actividadId)));
  },

  async contarCuentas() {
    await cargado;
    return Object.keys(estado.cuentas).length;
  },

  async cargarMuestras(coleccion) {
    cambiar(() => {
      estado.contenido = { ...estado.contenido, [coleccion]: inicial().contenido[coleccion] };
    });
  },
};

