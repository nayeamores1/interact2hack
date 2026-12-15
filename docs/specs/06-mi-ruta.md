# Spec 06 · Mi ruta

Historias: HU-25 a HU-29 ([EP6](../historias/06-mi-ruta.md)).

Propuesta del equipo. Reglas E1–E6 en el [PRD](../prd/interact2hack.md#7-mi-ruta--propuesta-del-equipo).

El equipo autorizó programarla el 3 de diciembre de 2026. El docente la aprobó como parte de la entrega (A12 cerrado; registrado el 14 de diciembre de 2026).

## Datos

| Dónde | Campos | Quién |
| --- | --- | --- |
| `usuarios/{uid}/ruta/{actividadId}` | `titulo`, `guardadaEn` | Solo su dueño |

El identificador es el de la actividad. Por eso no se duplica. El título se guarda para nombrar una actividad retirada. Las horas se leen siempre de la agenda.

En modo demostración se guarda en el teléfono, separado por cuenta.

## Comportamiento

- Subvista de Agenda: selector «Toda la agenda» / «Mi ruta».
- Cada clip permite guardar o quitar.
- Mi ruta ordena por fecha y hora, agrupada por día.
- **Cruce:** inicio A < fin B e inicio B < fin A. Las contiguas no se cruzan. Se nombra la otra actividad y el tramo. Se pueden mantener ambas.
- Un fin anterior al inicio significa que termina al día siguiente.
- Sin fecha, inicio o fin: «Horario incompleto». No se inventan horas.
- Un cambio publicado de horario se refleja y recalcula los cruces.
- Si la actividad ya no existe: «Actividad retirada», con opción de quitarla.
- Vacía: mensaje y «Volver a la agenda».
- Un aviso fijo dice que guardar no reserva, no inscribe y no acredita asistencia.
- Sin conexión se ve el cambio en pantalla. Si la app se cierra antes de reconectar, ese cambio puede perderse.

## Criterios de aceptación → verificación

Leyenda: **Auto** = `npm test` · **Reglas** = `npm run test:reglas` (emuladores) · **Producción** = `npm run test:produccion` (proyecto real) · **Manual** = recorrido a mano, con fecha y modo.

| # | Criterio | Historia | Verificación | Estado |
| --- | --- | --- | --- | --- |
| 1 | Guardar dos veces la misma actividad deja una sola | HU-25 | Diseño de datos (id = actividad); Reglas › «E1: …» | ✓ |
| 2 | Dos actividades superpuestas avisan «Cruce de horario» en ambas | HU-27 | Auto › «E3: se avisan los intervalos superpuestos, no los contiguos»; Manual ([captura](../capturas/07-mi-ruta-cruce.jpg)) | ✓ |
| 3 | Dos contiguas no avisan | HU-27 | Auto › «E3: …» | ✓ |
| 4 | Una actividad que pasa la medianoche se cruza con la del día siguiente | HU-27 | Auto › «E3: una actividad que pasa la medianoche…» | ✓ |
| 5 | Sin hora de fin se lee «Horario incompleto» | HU-28 | Auto › «E4: …»; Manual web 14-dic | ✓ |
| 6 | Una actividad borrada de la agenda aparece como «Actividad retirada» | HU-29 | Auto › «E2 y E5: …»; Manual Android en emuladores (Avance 3) | ✓ |
| 7 | La selección sigue al cerrar sesión y volver a entrar | HU-26 | Manual web 14-dic contra Firebase real (Mi ruta · 2 tras salir y entrar) | ✓ |
| 8 | Otra cuenta, incluida la administradora, no puede leerla | HU-25 | Reglas › «E1: …»; Producción › «E1: Mi ruta propia sí, ajena no» | ✓ |
| 9 | Guardar no reserva, no inscribe ni acredita asistencia | HU-25 | Reglas › «E6: …»; Producción › «E6: …»; aviso fijo en pantalla | ✓ |

Detalle de cada recorrido: [verificacion.md](../verificacion.md).
