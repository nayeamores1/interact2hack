# Spec 03 · Retos

Historias: HU-12 a HU-14 ([EP3](../historias/03-retos.md)).

Reglas: D6, D7, D16.

## Datos
- Reto: categoría (diseño, programación, videojuegos, otra), título, resumen, detalle, novedades, publicado, muestra.

## Comportamiento
- La cuenta general solo ve retos publicados.
- Cada categoría tiene forma propia y su nombre escrito.
- El detalle muestra resumen, información general y novedades.
- No hay entregas, equipos ni puntajes.

## Criterios de aceptación → verificación

Leyenda: **Auto** = `npm test` · **Reglas** = `npm run test:reglas` (emuladores) · **Producción** = `npm run test:produccion` (proyecto real) · **Manual** = recorrido a mano, con fecha y modo.

| # | Criterio | Historia | Verificación | Estado |
| --- | --- | --- | --- | --- |
| 1 | Los retos se ordenan por categoría, cada una con su forma y su nombre | HU-12 | Manual web 14-dic ([captura](../capturas/08-retos.jpg)) | ✓ |
| 2 | El detalle muestra resumen, información general y novedades | HU-13 | Manual web 14-dic ([captura](../capturas/09-reto-detalle.jpg)) | ✓ |
| 3 | Sin detalle se lee «Información por confirmar» | HU-13 | Manual web 14-dic (reto de videojuegos) | ✓ |
| 4 | Un reto sin publicar no aparece a la cuenta general | HU-14 | Reglas › «retos sin publicar: solo el administrador» | ✓ |
| 5 | No hay entregas, equipos ni puntajes | HU-12 | Revisión de pantallas y de `tipos.ts` | ✓ |

Detalle de cada recorrido: [verificacion.md](../verificacion.md).
