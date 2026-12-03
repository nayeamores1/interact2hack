import type { Contenidos, DatosRegistro, NombreColeccion, Perfil, Sesion } from './tipos.ts';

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
  contarCuentas(): Promise<number>;
  cargarMuestras(coleccion: NombreColeccion): Promise<void>;
}

/** Error con un texto listo para mostrar. */
export class ErrorVisible extends Error {}
