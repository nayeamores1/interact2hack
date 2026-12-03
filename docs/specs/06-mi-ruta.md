# Spec 06 · Mi ruta

Propuesta del equipo. Reglas E1–E6 en el [PRD](../prd/interact2hack.md#7-mi-ruta--propuesta-del-equipo).

El equipo autorizó programarla el 3 de diciembre de 2026. Falta registrar la confirmación del docente (A12).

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

## Criterios de aceptación

- [x] Guardar dos veces la misma actividad deja una sola (identificador único).
- [x] Dos actividades superpuestas avisan «Cruce de horario» en ambas.
- [x] Dos contiguas no avisan.
- [x] Sin hora de fin se lee «Horario incompleto».
- [x] Una actividad borrada de la agenda aparece como «Actividad retirada».
- [x] La selección sigue al cerrar y volver a abrir la app con la misma cuenta.
- [x] Otra cuenta, incluida la administradora, no puede leerla.

Cómo se comprobó: [VERIFICACION.md](../diseno/VERIFICACION.md).
