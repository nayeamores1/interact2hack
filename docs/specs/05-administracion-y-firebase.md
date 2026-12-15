# Spec 05 · Administración y Firebase

Historias: HU-20 a HU-24 ([EP5](../historias/05-administracion.md)).

Reglas: D5, D13–D16, D19. Supuestos: S5, S9.

## Datos en Firestore
| Colección | Lee | Escribe |
| --- | --- | --- |
| `agenda`, `sedes`, `anuncios`, `aliados` | Con sesión | Administrador |
| `retos` | Con sesión, solo publicados. Administrador todos | Administrador |
| `usuarios/{uid}` | Solo su dueño | Solo su dueño |
| `usuarios/{uid}/ruta/{actividadId}` | Solo su dueño | Solo su dueño |
| `registros/{uid}` (solo fecha) | Su dueño y administrador | Su dueño, solo al crear |
| `admins/{uid}` | Su dueño | Nadie desde la app; se crea en la consola |

## Comportamiento
- Sin configuración de Firebase, la app funciona en **modo demostración** y lo dice.
- El administrador crea, edita y borra. Borrar pide confirmación.
- El panel muestra el total de cuentas. No muestra perfiles.
- Exportar datos personales queda fuera hasta resolver A6.

## Criterios de aceptación → verificación

Leyenda: **Auto** = `npm test` · **Reglas** = `npm run test:reglas` (emuladores) · **Producción** = `npm run test:produccion` (proyecto real) · **Manual** = recorrido a mano, con fecha y modo.

| # | Criterio | Historia | Verificación | Estado |
| --- | --- | --- | --- | --- |
| 1 | El administrador crea, edita y borra en las cinco secciones | HU-20 | Reglas › «D5, D13, D16: …»; Manual web 14-dic (demo) y Android (emuladores) | ✓ |
| 2 | Borrar pide confirmación | HU-20 | Manual web 14-dic ([captura](../capturas/18-admin-borrar.jpg)) | ✓ |
| 3 | Un anuncio publicado aparece al instante y urgente va primero | HU-21 | Manual web 14-dic: «Cambio de sede de prueba» | ✓ |
| 4 | El panel muestra el total de cuentas, sin perfiles | HU-22 | Reglas › «D19: solo el administrador cuenta las cuentas»; Manual ([captura](../capturas/17-admin.jpg)) | ✓ |
| 5 | La cuenta administradora también crea su registro | HU-22 | Reglas › «D19: la cuenta administradora también crea su propio registro» | ✓ |
| 6 | Una cuenta general no puede escribir contenido | HU-23 | Reglas › «una cuenta general no escribe contenido»; Producción › «no escribe contenido» | ✓ |
| 7 | Nadie puede crearse como administrador desde la app | HU-23 | Reglas y Producción › «D15: …» | ✓ |
| 8 | Una sección vacía ofrece «Cargar contenido de muestra» | HU-24 | Manual web 14-dic: borrar todos los anuncios y volver a cargarlos ([vacío](../capturas/19-estado-vacio.jpg)) | ✓ |
| 9 | Las reglas publicadas en el proyecto real son las del repositorio | HU-23 | `firebase deploy --only firestore` el 14-dic; Producción, 10 de 10 | ✓ |

Detalle de cada recorrido: [verificacion.md](../verificacion.md).
