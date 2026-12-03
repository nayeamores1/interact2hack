# Spec 02 · Agenda y mapa

Reglas: D5, D8. Supuestos: S2, S6.

## Datos
- Actividad: título, descripción, fecha (AAAA-MM-DD), inicio (HH:MM), fin opcional, sede, muestra.
- Sede: número, nombre, descripción, validada.

## Comportamiento
- La agenda agrupa por día y ordena por hora de inicio.
- Estado según la hora del teléfono: «● Ahora» (inicio ≤ ahora < fin), «Después», «Finalizada».
- Sin hora de fin: antes del inicio «Después»; luego «Sin hora de fin».
- Al abrir, se selecciona el día actual si existe; si no, el primero con actividades por venir.
- «Ver en el mapa» abre el mapa con la sede seleccionada.
- Cada actividad se puede guardar en [Mi ruta](06-mi-ruta.md).
- El mapa es un esquema. Dice que no es un plano oficial. No pide ubicación.

## Criterios de aceptación
- [ ] Una actividad en curso muestra «● Ahora».
- [ ] Tocar un punto o la leyenda muestra la descripción de la sede.
- [ ] Un cambio del administrador aparece sin reinstalar.
- [ ] Sin red hay mensaje y «Reintentar».
