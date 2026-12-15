# Spec 01 · Splash, acceso y privacidad

Historias: HU-01 a HU-06 ([EP1](../historias/01-acceso.md)).

Reglas: D1–D4, D14, D15, D17, D18. Supuestos: S1, S4.

## Comportamiento
- El splash muestra logo y Nooby. Dura lo que la entrada (1250 ms) y se salta con un toque.
- Sin sesión solo se ven: Ingresar, Crear cuenta y Privacidad.
- Crear cuenta pide nombre, correo, contraseña y teléfono opcional.
- No se pregunta por inscripción, pago ni equipo.
- «Continuar con Google» funciona en la app instalada (APK de EAS Build): abre la elección de cuenta de Google y entra con Firebase Auth. La primera vez crea `usuarios/{uid}` con el nombre y el correo de Google, y `registros/{uid}`, igual que Crear cuenta.
- En Expo Go y en la web el botón se ve deshabilitado con «Solo en la app instalada».
- Si la persona cierra la elección de cuenta, no se muestra ningún error.
- «Olvidé mi contraseña» envía el correo de recuperación.

## Validación
- Nombre: 2 a 80 caracteres.
- Correo: formato válido.
- Contraseña: 8 caracteres o más.
- Teléfono: vacío, o 7 a 15 dígitos (admite +, espacios y guiones).

## Criterios de aceptación → verificación

Leyenda: **Auto** = `npm test` · **Reglas** = `npm run test:reglas` (emuladores) · **Producción** = `npm run test:produccion` (proyecto real) · **Manual** = recorrido a mano, con fecha y modo.

| # | Criterio | Historia | Verificación | Estado |
| --- | --- | --- | --- | --- |
| 1 | El splash muestra logo y Nooby originales y se salta con un toque | HU-01 | Manual web 14-dic, Firebase y demo ([captura](../capturas/01-splash.jpg)); Android en el Avance 3 | ✓ |
| 2 | Se crea una cuenta sin teléfono y se entra a Agenda | HU-02 | Auto › «D4: se puede registrar sin teléfono»; Manual web 14-dic contra Firebase real | ✓ |
| 3 | Un error dice qué campo falla y cómo corregirlo | HU-02 | Auto › «el registro explica cada campo inválido»; Manual ([captura](../capturas/04-registro-errores.jpg)) | ✓ |
| 4 | Una contraseña equivocada no entra y lo dice | HU-03 | Manual web 14-dic contra Firebase ([captura](../capturas/03-ingresar-error.jpg)); Auto › «modo demostración: una clave equivocada no entra» | ✓ |
| 5 | «Olvidé mi contraseña» pide el enlace de recuperación | HU-03 | Manual Android en emuladores (Avance 3). No se envió un correo real | ✓ parcial |
| 6 | Privacidad se abre sin sesión | HU-04 | Manual web 14-dic ([captura](../capturas/16-privacidad.jpg)) | ✓ |
| 7 | Cerrar sesión vuelve a Ingresar | HU-05 | Manual web 14-dic, Firebase y demo | ✓ |
| 8 | Sin sesión no se lee el contenido | HU-02, HU-03 | Reglas y Producción › «D2: sin sesión no se lee el contenido» | ✓ |
| 9 | En Expo Go, «Continuar con Google» se ve deshabilitado con «Solo en la app instalada» | HU-06 | Manual Expo Go | Pendiente |
| 10 | En el APK, Google entra a Agenda y crea el perfil la primera vez | HU-06 | Manual Android con el APK | Pendiente |
| 11 | Cancelar la elección de cuenta no muestra error | HU-06 | Manual Android con el APK | Pendiente |

Detalle de cada recorrido: [verificacion.md](../verificacion.md).
