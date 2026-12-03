import { hayFirebase } from './configuracion.ts';
import { repositorioDemo } from './demo.ts';
import { crearRepositorioFirebase } from './firebase.ts';
import type { Repositorio } from './repositorio.ts';

export const repositorio: Repositorio = hayFirebase ? crearRepositorioFirebase() : repositorioDemo;
