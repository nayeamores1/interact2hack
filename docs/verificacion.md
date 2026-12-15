# Verificación

Solo se anota lo que se ejecutó. Cada spec enlaza aquí desde su tabla criterio → verificación.

## APK con Google · 15 de diciembre de 2026

APK compilado con EAS Build (perfil `preview`) a partir del commit `8e4d780`. La huella SHA-1 de la llave de EAS está registrada en la app Android de Firebase.

| Comprobado a mano | Resultado |
| --- | --- |
| Instalar el APK en un Android del equipo | Se instala y abre |
| «Continuar con Google» en el APK (HU-06, spec 01 criterio 10) | Entra con la cuenta de Google ✓ |
| Cancelar la elección de cuenta (criterio 11) | No probado |
| Expo Go muestra «Solo en la app instalada» (criterio 9) | No probado |

## Proyecto final · 14 de diciembre de 2026

### Pruebas automáticas

| Prueba | Comando | Resultado |
| --- | --- | --- |
| Tipos | `npm run tipos` | Sin errores |
| Lógica y contraste | `npm test` | 20 de 20 (nueva: «modo demostración: una clave equivocada no entra») |
| Reglas en el proyecto real `interact2hack-usfq` | `npm run test:produccion` | 10 de 10. Crea una cuenta temporal y la borra al terminar |
| Reglas en emuladores | `npm run test:reglas` | No se repitió: en esta máquina no hay Java. Resultado del Avance 3: 13 de 13. Las reglas no cambiaron desde entonces |

### App web (navegador del escritorio, 375 × 812) contra Firebase real

| Comprobado a mano | Captura |
| --- | --- |
| Crear cuenta, entrar a Agenda con datos de Firestore | [05c](capturas/05c-agenda-firebase.jpg) |
| Guardar en Mi ruta; la selección sigue tras cerrar sesión y volver a entrar | — |
| Retos, guardar perfil («✓ Cambios guardados.»), cerrar sesión | [14](capturas/14-perfil.jpg) |
| Contraseña equivocada: «Correo o contraseña incorrectos.» | [03](capturas/03-ingresar-error.jpg) |
| Red cortada en la pestaña: «Cargando…», a los 10 s «No pudimos cargar los aliados y mentores…» y «Reintentar» | [21](capturas/21-estado-cargando.jpg), [20](capturas/20-estado-error.jpg) |
| Administrador: el contenido de muestra se escribió con `npm run cargar-muestras` usando la cuenta administradora y las reglas publicadas | — |

### App web en modo demostración

| Comprobado a mano | Captura |
| --- | --- |
| Splash con logo y Nooby, toque para entrar | [01](capturas/01-splash.jpg) |
| Validaciones del registro, registro | [04](capturas/04-registro-errores.jpg) |
| Agenda, vista previa «● Ahora» del 19 de febrero | [05](capturas/05-agenda.jpg), [05b](capturas/05b-agenda-ahora.jpg) |
| Mi ruta, cruce y «Horario incompleto»; abrir el mapa desde Mi ruta | [06](capturas/06-mi-ruta.jpg), [07](capturas/07-mi-ruta-cruce.jpg) |
| Mapa con la sede elegida, retos y detalle | [10](capturas/10-mapa.jpg), [08](capturas/08-retos.jpg), [09](capturas/09-reto-detalle.jpg) |
| Más, anuncios (urgentes primero), aliados, perfil, privacidad | [11](capturas/11-mas.jpg)–[16](capturas/16-privacidad.jpg) |
| Administrador: total de cuentas, crear anuncio urgente, editar actividad, borrar con confirmación | [17](capturas/17-admin.jpg), [18b](capturas/18b-admin-editar.jpg), [18](capturas/18-admin-borrar.jpg) |
| Borrar todos los anuncios: estado vacío con Nooby; «Cargar contenido de muestra» los restaura | [19](capturas/19-estado-vacio.jpg) |

### Cambios del 14 de diciembre (E7–E9)

| Comprobado | Resultado |
| --- | --- |
| `npm test` | 21 de 21 (nueva: «E8: el sitio web de una ficha debe ser https») |
| `npm run test:produccion` tras publicar las reglas nuevas | 10 de 10 |
| `npm run cargar-muestras` con la cuenta administradora | 13 fichas ficticias escritas: las reglas nuevas aceptan organización y sitio web |
| Íconos en la barra, activo en lima | [11](capturas/11-mas.jpg) |
| Mapa 3D del campus, «Vista 2D/3D» | [10](capturas/10-mapa.jpg) |
| Mentores y jueces, Auspiciantes y el detalle de cada ficha | [13](capturas/13-mentores.jpg), [13b](capturas/13b-ficha-mentor.jpg), [13c](capturas/13c-auspiciantes.jpg), [13d](capturas/13d-ficha-auspiciante.jpg) |
| Error `auth/already-initialized` al recargar en Expo Go (Android) | Corregido: se reutilizan la app y la sesión de Firebase |

El mapa en el navegador no cargaba con `srcdoc` (el iframe quedaba aislado y MapLibre no arrancaba). Se cambió a un blob del mismo origen.

### Sedes en el mapa (14 de diciembre)

| Comprobado | Resultado |
| --- | --- |
| `npm test` | 22 de 22 (nueva: «E9: las coordenadas de una sede deben estar en el campus») |
| Reglas publicadas, `npm run cargar-muestras` y `npm run test:produccion` | 5 sedes escritas; 10 de 10 |
| Cinco sedes numeradas sobre su edificio | [10](capturas/10-mapa.jpg) |
| Tocar un marcador elige la sede; llegar con `?sede=` viaja hasta ella | [10b](capturas/10b-mapa-sede.jpg) |

Fuente de las coordenadas: edificios con nombre en OpenStreetMap (Miguel de Santiago, Da Vinci, Casa Blanca, Darwin) y el punto «Teatro Calderón de la Barca», cotejados con el plano oficial del campus y Google Maps que envió el equipo.

### Cómo llegar (14 de diciembre)

| Comprobado | Resultado |
| --- | --- |
| `npm test` | 24 de 24 (nuevas: «E10: distancia y tiempo a pie», «E10: lejos del campus se ofrece Google Maps») |
| Ubicación simulada junto a Miguel de Santiago, destino Da Vinci | Ruta a pie en lima y «A 770 m · unos 10 min a pie» ([10c](capturas/10c-mapa-guia.jpg)) |
| Ubicación simulada en el centro de Quito | «Estás lejos del campus» y «Abrir en Google Maps» ([10d](capturas/10d-mapa-lejos.jpg)) |
| Sin etiquetas «Por confirmar» ni aviso del mapa | [10](capturas/10-mapa.jpg) |

Falta probarlo en el teléfono, caminando por el campus. La ruta la da el servicio de rutas a pie de OpenStreetMap: si los senderos internos no están cargados ahí, puede rodear por la calle.

### Pestaña Aliados (14 de diciembre)

| Comprobado | Resultado |
| --- | --- |
| `npm test` | 25 de 25 (nueva: «E11: la foto de una ficha debe ser https») |
| Reglas publicadas, `cargar-muestras` y `test:produccion` | 13 fichas con imagen; 10 de 10 |
| Selector Mentores · Jueces · Auspiciantes con fotos y logos | [13](capturas/13-mentores.jpg), [13e](capturas/13e-jueces.jpg), [13c](capturas/13c-auspiciantes.jpg) |
| Detalle con la foto en grande | [13f](capturas/13f-ficha-juez.jpg) |
| «Más» sin mentores ni auspiciantes | [11](capturas/11-mas.jpg) |

Las imágenes de muestra son ilustraciones de DiceBear, no fotos de personas reales. Para las fichas oficiales hace falta la autorización de cada persona (A8).

### No comprobado en el proyecto final

- Panel de administración en la interfaz contra Firebase real (sí en demostración y en emuladores, y las escrituras con `cargar-muestras`).
- Expo Go en un teléfono físico con el proyecto real: queda para la demo del 15 de diciembre.

## Avance 3 · 3 de diciembre de 2026

### Pruebas automáticas

| Prueba | Comando | Resultado |
| --- | --- | --- |
| Tipos | `npm run tipos` | Sin errores |
| Lógica y contraste | `npm test` | 19 de 19 |
| Reglas de Firestore, en emuladores locales | `npm run test:reglas` | 13 de 13 |

### App en Android

Emulador de Android (API 37) con Expo Go 58.0.6.

| Modo | Comprobado a mano |
| --- | --- |
| Demostración | Splash, ingreso, administrador de muestra, agenda con «Ahora» simulado, «Ver en el mapa», retos, publicar anuncio urgente, cerrar sesión, crear cuenta, «Más» sin administración, anuncios, aliados y perfil |
| Emuladores de Firebase | Crear cuenta, guardar teléfono, cerrar sesión, ingresar como administrador, total de cuentas, publicar y borrar, sesión conservada al reiniciar, splash animado |
| Emuladores de Firebase | Privacidad sin sesión, pedir recuperación de contraseña, detalle de reto, editar un anuncio, vaciar la sección y «Cargar contenido de muestra» |
| Sin servidor | La agenda ya cargada avisa «Sin conexión». Una pantalla sin datos muestra error y «Reintentar» |

### Mi ruta

Mismo emulador de Android.

| Modo | Comprobado a mano |
| --- | --- |
| Emuladores de Firebase | Vacía y «Volver a la agenda», guardar, cruce nombrado en las dos actividades, «Horario incompleto», quitar |
| Emuladores de Firebase | Cambio de hora y borrado de una actividad en la base: el cruce desaparece al quedar contiguas y la borrada sale como «Actividad retirada» |
| Emuladores de Firebase | La selección sigue al reiniciar. La cuenta administradora y la general ven cada una la suya |
| Sin servidor | Quitar y guardar se reflejan en pantalla |
| Demostración | Guardar, reiniciar, ver en Mi ruta y abrir el mapa desde ahí |

El cambio de hora y el borrado se hicieron directo en el emulador de Firestore, no desde el editor de la app.

No se comprobó que un cambio hecho sin conexión llegue al servidor al reconectar.

La recuperación de contraseña llegó como solicitud al emulador. No se envió un correo real.

La versión web solo se revisó en la pantalla de ingreso.

### Brand board

Se copió **solo el HTML** a una carpeta fuera del repositorio y se abrió en Chrome.

| Comprobación | Resultado |
| --- | --- |
| Imágenes incrustadas | 14, ninguna rota |
| Fuentes incrustadas | 4 cargadas |
| anime.js | Cargado. La entrada de Nooby y la línea de tiempo se animan |
| Recursos externos | Ninguno |
| Consola | Sin errores |
| Anchos 320 y 1440 | Sin desplazamiento horizontal |
| Reducir movimiento, a 320 | Nooby quieto y completo, también al repetir |
| Texto menor de 12 | Ninguno |

### Revisión de las cinco condiciones del Avance 3

| Condición | Dónde |
| --- | --- |
| MVP en tres niveles | [PRD, sección 6](prd/interact2hack.md#6-alcance-del-mvp) |
| Huecos con responsable | [Preguntas](preguntas.md) |
| Brand board en un solo archivo, probado fuera del repo | Tabla anterior |
| PRD y DESIGN.md coinciden | [PRD, sección 4](prd/interact2hack.md#4-secciones) y [DESIGN.md, sección 4](../DESIGN.md#4-pantallas), revisadas a mano |
| Preguntas priorizadas | [Preguntas](preguntas.md) |

### Revisión de código con Codex

Codex revisó la rama completa y señaló dos posibles fallos. Ninguno se confirmó.

| Hallazgo | Resultado |
| --- | --- |
| La cuenta administradora no crearía su registro para el total | No se confirmó: las reglas permiten a cada cuenta crear el suyo. Se añadió una prueba |
| Un perfil perdido no podría repararse si cambia el correo | No se confirmó: sin perfil, la app usa el correo de la sesión de Firebase, el mismo que validan las reglas. La app no permite cambiar el correo |

Una segunda revisión, sobre Mi ruta, señaló un fallo:

| Hallazgo | Resultado |
| --- | --- |
| Al cambiar de cuenta, la lectura anterior podía seguir en memoria | Corregido: cada lectura queda ligada a su clave. La navegación ya desmontaba la pantalla al cerrar sesión. Después se repitió en el emulador el cambio entre dos cuentas: cada una vio solo su ruta |

### Marca

Los cinco PNG originales no cambiaron. Ver [SHA-256](diseno/marca/ORIGINALES.md).

### No comprobado

- Teléfono físico e iOS.
- Proyecto de Firebase real: no existía todavía (se creó para el proyecto final).
- Ingreso con Google: funciona en el APK (15 de diciembre); en Expo Go sigue deshabilitado.
- «Reducir movimiento» dentro de la app.
- Lector de pantalla.
- Corte de red real en un teléfono.
