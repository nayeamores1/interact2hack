import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Actividad, Anuncio } from '../src/datos/tipos.ts';
import { ordenarAnuncios } from '../src/logica/anuncios.ts';
import { validarContenido, valoresIniciales } from '../src/logica/formularios.ts';
import { diaInicial, estadoActividad, nombreDia } from '../src/logica/tiempo.ts';
import { validarRegistro } from '../src/logica/validacion.ts';
import { contenidoDeMuestra } from '../src/datos/muestra.ts';

const actividad = (extra: Partial<Actividad> = {}): Actividad => ({
  id: 'x', titulo: 'x', fecha: '2027-02-19', inicio: '10:00', fin: '11:00', muestra: true, ...extra,
});
const a = (h: number, m = 0, d = 19) => new Date(2027, 1, d, h, m);

test('estado de una actividad según la hora', () => {
  assert.equal(estadoActividad(actividad(), a(9, 59)), 'despues');
  assert.equal(estadoActividad(actividad(), a(10)), 'ahora');
  assert.equal(estadoActividad(actividad(), a(11)), 'finalizada');
});

test('sin hora de fin no se inventa un final', () => {
  const sinFin = actividad({ fin: undefined });
  assert.equal(estadoActividad(sinFin, a(9)), 'despues');
  assert.equal(estadoActividad(sinFin, a(23)), 'sin-fin');
});

test('una actividad que cruza la medianoche sigue en curso', () => {
  const noche = actividad({ inicio: '23:00', fin: '01:00' });
  assert.equal(estadoActividad(noche, a(0, 30, 20)), 'ahora');
});

test('día inicial: hoy, el próximo o el último', () => {
  const lista = [actividad(), actividad({ fecha: '2027-02-21' })];
  assert.equal(diaInicial(lista, a(12, 0, 19)), '2027-02-19');
  assert.equal(diaInicial(lista, a(12, 0, 20)), '2027-02-21');
  assert.equal(diaInicial(lista, a(12, 0, 25)), '2027-02-21');
  assert.equal(diaInicial([], a(12)), undefined);
  assert.equal(nombreDia('2027-02-19'), 'Viernes 19');
});

test('D4: se puede registrar sin teléfono', () => {
  const r = validarRegistro({ nombre: ' Ana ', correo: 'ANA@demo.test', clave: 'clave-segura', telefono: '' });
  assert.equal(r.valido, true);
  assert.deepEqual(r.datos, { nombre: 'Ana', correo: 'ana@demo.test', clave: 'clave-segura' });
});

test('el registro explica cada campo inválido', () => {
  const r = validarRegistro({ nombre: '', correo: 'mal', clave: '123', telefono: 'abc' });
  assert.deepEqual(Object.keys(r.errores).sort(), ['clave', 'correo', 'nombre', 'telefono']);
});

test('D10: sin autorización no se guarda el contacto', () => {
  const base = { ...valoresIniciales('aliados'), tipo: 'mentor', nombre: 'M', descripcion: 'd', especialidad: 'UX', contacto: '099 000 0000' };
  assert.equal('contacto' in validarContenido('aliados', base).item, false);
  assert.equal(validarContenido('aliados', { ...base, contactoAutorizado: true }).item.contacto, '099 000 0000');
});

test('un mentor necesita especialidad', () => {
  const r = validarContenido('aliados', { ...valoresIniciales('aliados'), tipo: 'mentor', nombre: 'M', descripcion: 'd' });
  assert.ok(r.errores.especialidad);
});

test('la agenda rechaza fechas y horas imposibles', () => {
  const r = validarContenido('agenda', { ...valoresIniciales('agenda'), titulo: 't', fecha: '2027-02-30', inicio: '25:00' });
  assert.ok(r.errores.fecha);
  assert.ok(r.errores.inicio);
});

test('D11: la imagen de un anuncio debe ser un enlace https', () => {
  const r = validarContenido('anuncios', { ...valoresIniciales('anuncios'), titulo: 't', texto: 'x', imagenUrl: 'http://a' }, 5);
  assert.ok(r.errores.imagenUrl);
  assert.equal(r.item.publicadoEn, 5);
});

test('anuncios: urgentes primero y luego los más nuevos', () => {
  const n = (id: string, publicadoEn: number, urgente: boolean): Anuncio => ({ id, titulo: id, texto: id, publicadoEn, urgente });
  const orden = ordenarAnuncios([n('viejo', 1, false), n('urgente', 2, true), n('nuevo', 3, false)]).map((x) => x.id);
  assert.deepEqual(orden, ['urgente', 'nuevo', 'viejo']);
});

test('el contenido de muestra pasa la misma validación que el del administrador', () => {
  for (const [coleccion, lista] of Object.entries(contenidoDeMuestra)) {
    for (const item of lista) {
      const r = validarContenido(coleccion as keyof typeof contenidoDeMuestra, valoresIniciales(coleccion as keyof typeof contenidoDeMuestra, item), 'publicadoEn' in item ? item.publicadoEn : undefined);
      const { id, ...esperado } = item;
      assert.deepEqual(r.errores, {}, id);
      assert.deepEqual(r.item, esperado, id);
    }
  }
});
