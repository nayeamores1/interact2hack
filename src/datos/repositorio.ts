import type { Actividad, Contenidos, DatosRegistro, Guardada, NombreColeccion, Perfil, Sesion } from './tipos.ts';

export type Cancelar = () => void;

export interface Lectura<T> {
  datos: T[];
  /** true si viene de la copia local porque no hay conexión. */
  desactualizado: boolean;
}

export interface Repositorio {
  modo: 'demo' | 'firebase';
  observarSesion(alCambiar: (sesion: Sesion | null) => void): Cancelar;
  ingresar(correo: string, clave: string): Promise<void>;
  /** HU-06: solo en la app instalada. Si la persona cancela, termina sin error. */
  ingresarConGoogle(): Promise<void>;
  registrar(datos: DatosRegistro): Promise<void>;
  recuperar(correo: string): Promise<void>;
  salir(): Promise<void>;
  guardarPerfil(sesion: Sesion, cambios: Pick<Perfil, 'nombre' | 'telefono'>): Promise<void>;
  observar<C extends NombreColeccion>(
    coleccion: C,
    esAdmin: boolean,
    alCambiar: (lectura: Lectura<Contenidos[C]>) => void,
    alFallar: (error: Error) => void,
  ): Cancelar;
  guardar<C extends NombreColeccion>(coleccion: C, item: Omit<Contenidos[C], 'id'>, id?: string): Promise<void>;
  borrar(coleccion: NombreColeccion, id: string): Promise<void>;
  /** Mi ruta: selección privada de cada cuenta. */
  observarRuta(uid: string, alCambiar: (lectura: Lectura<Guardada>) => void, alFallar: (error: Error) => void): Cancelar;
  guardarEnRuta(uid: string, actividad: Pick<Actividad, 'id' | 'titulo'>): Promise<void>;
  quitarDeRuta(uid: string, actividadId: string): Promise<void>;
  contarCuentas(): Promise<number>;
  cargarMuestras(coleccion: NombreColeccion): Promise<void>;
}

/** Error con un texto listo para mostrar. */
export class ErrorVisible extends Error {}
