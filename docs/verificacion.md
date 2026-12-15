# Verificación · Avance 3

3 de diciembre de 2026. Solo se anota lo que se ejecutó. Las verificaciones del Avance 2 están en el historial de Git.

## Pruebas automáticas

| Prueba | Comando | Resultado |
| --- | --- | --- |
| Tipos | `npm run tipos` | Sin errores |
| Lógica y contraste | `npm test` | 19 de 19 |
| Reglas de Firestore, en emuladores locales | `npm run test:reglas` | 13 de 13 |

## App en Android

Emulador de Android (API 37) con Expo Go 58.0.6.

| Modo | Comprobado a mano |
| --- | --- |
| Demostración | Splash, ingreso, administrador de muestra, agenda con «Ahora» simulado, «Ver en el mapa», retos, publicar anuncio urgente, cerrar sesión, crear cuenta, «Más» sin administración, anuncios, aliados y perfil |
| Emuladores de Firebase | Crear cuenta, guardar teléfono, cerrar sesión, ingresar como administrador, total de cuentas, publicar y borrar, sesión conservada al reiniciar, splash animado |
| Emuladores de Firebase | Privacidad sin sesión, pedir recuperación de contraseña, detalle de reto, editar un anuncio, vaciar la sección y «Cargar contenido de muestra» |
| Sin servidor | La agenda ya cargada avisa «Sin conexión». Una pantalla sin datos muestra error y «Reintentar» |

## Mi ruta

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

## Brand board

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

## Revisión de las cinco condiciones del Avance 3

| Condición | Dónde |
| --- | --- |
| MVP en tres niveles | [PRD, sección 6](../prd/interact2hack.md#6-alcance-del-mvp) |
| Huecos con responsable | [Preguntas](../preguntas.md) |
| Brand board en un solo archivo, probado fuera del repo | Tabla anterior |
| PRD y DESIGN.md coinciden | [PRD, sección 4](../prd/interact2hack.md#4-secciones) y [DESIGN.md, sección 4](../../DESIGN.md#4-pantallas), revisadas a mano |
| Preguntas priorizadas | [Preguntas](../preguntas.md) |

## Revisión de código con Codex

Codex revisó la rama completa y señaló dos posibles fallos. Ninguno se confirmó.

| Hallazgo | Resultado |
| --- | --- |
| La cuenta administradora no crearía su registro para el total | No se confirmó: las reglas permiten a cada cuenta crear el suyo. Se añadió una prueba |
| Un perfil perdido no podría repararse si cambia el correo | No se confirmó: sin perfil, la app usa el correo de la sesión de Firebase, el mismo que validan las reglas. La app no permite cambiar el correo |

Una segunda revisión, sobre Mi ruta, señaló un fallo:

| Hallazgo | Resultado |
| --- | --- |
| Al cambiar de cuenta, la lectura anterior podía seguir en memoria | Corregido: cada lectura queda ligada a su clave. La navegación ya desmontaba la pantalla al cerrar sesión. Después se repitió en el emulador el cambio entre dos cuentas: cada una vio solo su ruta |

## Marca

Los cinco PNG originales no cambiaron. Ver [SHA-256](marca/ORIGINALES.md).

## No comprobado

- Teléfono físico e iOS.
- Proyecto de Firebase real: todavía no existe.
- Ingreso con Google: pendiente.
- «Reducir movimiento» dentro de la app.
- Lector de pantalla.
- Corte de red real en un teléfono.
