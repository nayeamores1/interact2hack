import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Actividad, Anuncio } from '../src/datos/tipos.ts';
import { ordenarAnuncios } from '../src/logica/anuncios.ts';
import { validarContenido, valoresIniciales } from '../src/logica/formularios.ts';
import { armarRuta, buscarCruces, intervalo, textoCruce } from '../src/logica/ruta.ts';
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

test('E8: el sitio web de una ficha debe ser https', () => {
  const base = { ...valoresIniciales('aliados'), tipo: 'auspiciante', nombre: 'A', descripcion: 'd', organizacion: 'Cafetería' };
  assert.equal(validarContenido('aliados', { ...base, sitioUrl: 'http://x.com' }).valido, false);
  const r = validarContenido('aliados', { ...base, sitioUrl: 'https://example.com' });
  assert.equal(r.valido, true);
  assert.equal(r.item.organizacion, 'Cafetería');
});

test('E11: la foto de una ficha debe ser https', () => {
  const base = { ...valoresIniciales('aliados'), tipo: 'juez', nombre: 'J', descripcion: 'd' };
  assert.equal(validarContenido('aliados', { ...base, fotoUrl: 'http://x.com/a.png' }).valido, false);
  const r = validarContenido('aliados', { ...base, fotoUrl: 'https://example.com/a.png' });
  assert.equal(r.valido, true);
  assert.equal(r.item.fotoUrl, 'https://example.com/a.png');
});

test('E9: las coordenadas de una sede deben estar en el campus', () => {
  const base = { ...valoresIniciales('sedes'), numero: '1', nombre: 'S', descripcion: 'd' };
  const bien = validarContenido('sedes', { ...base, lat: '-0.19641', lng: '−78.435337' });
  assert.deepEqual(bien.errores, {});
  assert.equal(bien.item.lng, -78.435337);
  assert.equal(validarContenido('sedes', { ...base, lat: '40.4', lng: '-3.7' }).valido, false);
  assert.equal(validarContenido('sedes', { ...base, lat: 'norte' }).valido, false);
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

test('E3: se avisan los intervalos superpuestos, no los contiguos', () => {
  const lista = [
    actividad({ id: 'a', titulo: 'Retos', inicio: '10:00', fin: '11:00' }),
    actividad({ id: 'b', titulo: 'Taller', inicio: '10:30', fin: '11:30' }),
    actividad({ id: 'c', titulo: 'Después', inicio: '11:30', fin: '12:00' }),
    actividad({ id: 'd', titulo: 'Otro día', fecha: '2027-02-20', inicio: '10:00', fin: '11:00' }),
  ];
  const cruces = buscarCruces(lista);
  assert.deepEqual(Object.keys(cruces).sort(), ['a', 'b']);
  assert.equal(textoCruce(cruces.a[0]), 'Cruce de horario con «Taller», de 10:30 a 11:00. Puedes mantener ambas.');
  assert.equal(cruces.b[0].con.id, 'a');
});

test('E3: una actividad que pasa la medianoche se cruza con la del día siguiente', () => {
  const cruces = buscarCruces([
    actividad({ id: 'noche', inicio: '23:00', fin: '01:00' }),
    actividad({ id: 'madrugada', fecha: '2027-02-20', inicio: '00:30', fin: '02:00' }),
  ]);
  assert.equal(cruces.noche[0].desde, '00:30');
  assert.equal(cruces.noche[0].hasta, '01:00');
});

test('E4: sin fecha, inicio o fin no se comprueban cruces', () => {
  for (const extra of [{ fin: undefined }, { inicio: '' }, { fecha: '' }, { fin: '10:00' }]) {
    assert.equal(intervalo(actividad(extra)), undefined);
  }
  assert.deepEqual(buscarCruces([actividad({ id: 'a' }), actividad({ id: 'b', fin: undefined })]), {});
});

test('E2 y E5: la ruta sigue a la agenda publicada y señala lo retirado', () => {
  const agenda = [actividad({ id: 'tarde', inicio: '15:00', fin: '16:00' }), actividad({ id: 'manana', inicio: '09:00', fin: '10:00' })];
  const { vigentes, retiradas } = armarRuta(
    [{ id: 'tarde', titulo: 'x', guardadaEn: 1 }, { id: 'borrada', titulo: 'Charla', guardadaEn: 2 }, { id: 'manana', titulo: 'x', guardadaEn: 3 }],
    agenda,
  );
  assert.deepEqual(vigentes.map((a) => a.id), ['manana', 'tarde']);
  assert.deepEqual(retiradas.map((g) => g.titulo), ['Charla']);
});

test('la muestra incluye un cruce para poder revisarlo', () => {
  assert.deepEqual(Object.keys(buscarCruces(contenidoDeMuestra.agenda)).sort(), ['a2', 'a7']);
});

test('modo demostración: una clave equivocada no entra', async () => {
  const { claveAceptada, resumenClave } = await import('../src/logica/claves.ts');
  const guardada = resumenClave('prueba1234');
  assert.equal(claveAceptada('prueba1234', guardada), true);
  assert.equal(claveAceptada('incorrecta', guardada), false);
  assert.equal(claveAceptada('cualquiera', undefined), true);
});

test('E10: distancia y tiempo a pie', async () => {
  const { distanciaMetros, textoGuia, minutosAPie } = await import('../src/logica/guia.ts');
  const d = distanciaMetros({ lat: -0.197226, lng: -78.436553 }, { lat: -0.19596, lng: -78.435207 });
  assert.ok(d > 180 && d < 220, `Miguel de Santiago → Da Vinci: ${d}`);
  assert.equal(minutosAPie(240), 3);
  assert.equal(textoGuia(236, 'Da Vinci'), 'A 240 m · unos 3 min a pie.');
  assert.equal(textoGuia(12, 'Da Vinci'), 'Llegaste a Da Vinci.');
});

test('E10: lejos del campus se ofrece Google Maps', async () => {
  const { lejosDelCampus, urlGoogleMaps } = await import('../src/logica/guia.ts');
  assert.equal(lejosDelCampus({ lat: -0.1965, lng: -78.4357 }), false);
  assert.equal(lejosDelCampus({ lat: -0.1807, lng: -78.4678 }), true);
  assert.match(urlGoogleMaps({ lat: -0.19596, lng: -78.435207 }), /^https:\/\/www\.google\.com\/maps\/dir\/\?api=1&destination=-0\.19596,-78\.435207&travelmode=walking$/);
});
