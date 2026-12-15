# Spec 02 · Agenda y mapa

Historias: HU-07 a HU-11, HU-30, HU-31, HU-35 y HU-36 ([EP2](../historias/02-agenda-y-mapa.md)).

Reglas: D5, D8. Supuestos: S2, S6. Propuestas: E7, E9, E10.

## Datos
- Actividad: título, descripción, fecha (AAAA-MM-DD), inicio (HH:MM), fin opcional, sede, muestra.
- Sede: número, nombre, descripción, validada, latitud y longitud (opcionales, dentro del campus).

## Comportamiento
- La agenda agrupa por día y ordena por hora de inicio.
- Estado según la hora del teléfono: «● Ahora» (inicio ≤ ahora < fin), «Después», «Finalizada».
- Sin hora de fin: antes del inicio «Después»; luego «Sin hora de fin».
- Al abrir, se selecciona el día actual si existe; si no, el primero con actividades por venir.
- «Ver en el mapa» abre el mapa con la sede seleccionada.
- Cada actividad se puede guardar en [Mi ruta](06-mi-ruta.md).
- El mapa muestra el campus USFQ Cumbayá (centro −0.19689, −78.43592) en 3D: edificios de OpenStreetMap extruidos, inclinación de 60°, con MapLibre dentro de un WebView (en web, un iframe).
- Se puede arrastrar, girar, inclinar y acercar. «Vista 3D / Vista 2D» cambia la inclinación y «Centrar campus» vuelve al encuadre inicial.
- Sin conexión, el mapa avisa y ofrece «Reintentar». La lista de sedes sigue debajo.
- Cada sede con coordenadas aparece en el mapa como un bloque con su número. Tocarlo elige la sede en la lista; elegir una sede en la lista (o llegar desde «Ver en el mapa») lleva el mapa hasta ella y la resalta en lima. Una sede sin coordenadas dice «Ubicación en el mapa por marcar».
- Sedes de muestra, ubicadas con el plano oficial del campus y OpenStreetMap:

| # | Sede | Edificio | Latitud | Longitud |
| --- | --- | --- | --- | --- |
| 1 | Miguel de Santiago | Primer edificio a la derecha de la entrada principal | −0.197226 | −78.436553 |
| 2 | Teatro Calderón de la Barca | Junto al Hall Principal, al lado de la biblioteca | −0.195994 | −78.436075 |
| 3 | Da Vinci | Primer edificio a la izquierda de la puerta de Av. Pampite | −0.195960 | −78.435207 |
| 4 | Teatro Casa Blanca | Cerca de Casa Tomate | −0.196776 | −78.435112 |
| 5 | Salón Azul | Dentro del Edificio Darwin, frente a la Plaza Maxwell | −0.196410 | −78.435337 |
- Las descripciones usan referencias dentro del campus (puertas, edificios vecinos).
- La lista de sedes no muestra etiquetas «Por confirmar» y el mapa no lleva aviso de plano: la atribución de OpenStreetMap queda en el botón ⓘ.
- **Cómo llegar (E10):** la sede elegida muestra «Cómo llegar». Al tocarlo, la app pide permiso de ubicación (solo entonces), dibuja tu punto en lima, una ruta a pie hasta la sede (servicio de rutas a pie de OpenStreetMap; si falla, una línea recta) y dice la distancia y el tiempo a pie (80 m por minuto). Se actualiza mientras caminas. A menos de 20 m dice «Llegaste a …».
- Sin permiso: «Activa la ubicación para guiarte» y «Abrir en Google Maps». A más de 3 km del campus: «Estás lejos del campus» y «Abrir en Google Maps».
- La ubicación no se guarda, no se envía a Firebase y se deja de leer al tocar «Dejar de guiar» o salir del mapa (D8, P22).
- La barra de navegación lleva un ícono por pestaña (E7): Agenda, Retos, Mapa y Más, en trazo recto, lima cuando está activa.

## Criterios de aceptación → verificación

Leyenda: **Auto** = `npm test` · **Reglas** = `npm run test:reglas` (emuladores) · **Producción** = `npm run test:produccion` (proyecto real) · **Manual** = recorrido a mano, con fecha y modo.

| # | Criterio | Historia | Verificación | Estado |
| --- | --- | --- | --- | --- |
| 1 | La agenda agrupa por día y ordena por hora | HU-07 | Manual web 14-dic contra Firestore ([captura](../capturas/05c-agenda-firebase.jpg)) | ✓ |
| 2 | Una actividad en curso muestra «● Ahora» | HU-08 | Auto › «estado de una actividad según la hora»; Manual con la vista previa ([captura](../capturas/05b-agenda-ahora.jpg)) | ✓ |
| 3 | Sin hora de fin no se inventa un final | HU-08 | Auto › «sin hora de fin no se inventa un final» | ✓ |
| 4 | Al abrir se elige hoy, el próximo día o el último | HU-07 | Auto › «día inicial: hoy, el próximo o el último» | ✓ |
| 5 | «Ver en el mapa» abre el mapa con la sede elegida en la lista | HU-09 | Manual web 14-dic | ✓ |
| 6 | Tocar un punto o la leyenda muestra la descripción de la sede | HU-10 | Manual web 14-dic | ✓ |
| 7 | El mapa no pide ubicación hasta que se toca «Cómo llegar» | HU-10, HU-36 | Revisión de código: la ubicación solo se pide en `useUbicacion` al activar la guía y se apaga al salir del mapa | ✓ |
| 8 | Un cambio del administrador aparece sin reinstalar | HU-11 | Manual Android en emuladores (Avance 3): cambio en la base visto en vivo | ✓ |
| 9 | Sin red hay mensaje y «Reintentar» | HU-07 | Manual web 14-dic con la red cortada en la pestaña ([captura](../capturas/20-estado-error.jpg)) | ✓ |
| 10 | El mapa abre centrado en la USFQ, en 3D, con los edificios del campus | HU-30 | Manual web 14-dic contra Firebase ([captura](../capturas/10-mapa.jpg)): contorno del campus en lima y edificios extruidos | ✓ |
| 11 | Se puede girar, inclinar y acercar; «Centrar campus» y «Vista 2D/3D» funcionan | HU-30 | Manual web 14-dic: «Vista 2D» aplana y el botón pasa a «Vista 3D». Arrastre y giro los da MapLibre | ✓ (falta probar en Expo Go) |
| 12 | La ubicación no se guarda ni se envía | HU-36 | Revisión de código: no se escribe en Firestore ni en AsyncStorage; solo se usa para la ruta | ✓ |
| 14 | Las cinco sedes aparecen sobre su edificio con su número | HU-35 | Manual web 15-dic contra Firebase ([captura](../capturas/10-mapa.jpg)). Coordenadas de los edificios con nombre en OpenStreetMap, cotejadas con el plano oficial y Google Maps | ✓ |
| 15 | Tocar una sede en el mapa la elige en la lista, y elegirla en la lista mueve el mapa | HU-35 | Manual web 15-dic: tocar el 4 eligió «Casa Blanca»; `/mapa?sede=salon-azul` viajó al Salón Azul ([captura](../capturas/10b-mapa-sede.jpg)) | ✓ |
| 16 | Una coordenada fuera del campus no se guarda | HU-35 | Auto › «E9: las coordenadas de una sede deben estar en el campus»; Reglas › «E9: …» (escrita; sin Java no se corrió). Reglas publicadas y 5 sedes escritas en el proyecto real | ✓ |
| 17 | «Cómo llegar» muestra tu punto, la ruta a pie, la distancia y el tiempo | HU-36 | Auto › «E10: distancia y tiempo a pie»; Manual web 15-dic con ubicación simulada en el campus: «A 770 m · unos 10 min a pie» y ruta en lima ([captura](../capturas/10c-mapa-guia.jpg)) | ✓ (falta en el teléfono) |
| 18 | Sin permiso o lejos del campus se ofrece Google Maps | HU-36 | Auto › «E10: lejos del campus se ofrece Google Maps»; Manual web 15-dic con ubicación simulada en Quito ([captura](../capturas/10d-mapa-lejos.jpg)) | ✓ |
| 19 | Descripciones internas y sin etiquetas «Por confirmar» ni aviso | HU-35 | Manual web 15-dic ([captura](../capturas/10-mapa.jpg)) | ✓ |
| 13 | Cada pestaña tiene su ícono y el activo se ve en lima | HU-31 | Manual web 14-dic ([captura](../capturas/11-mas.jpg)) | ✓ |

Detalle de cada recorrido: [verificacion.md](../verificacion.md).
