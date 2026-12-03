# Spec 05 · Administración y Firebase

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

## Criterios de aceptación
- [ ] Una cuenta general no puede escribir contenido.
- [ ] Nadie puede crearse como administrador desde la app.
- [ ] Una cuenta no puede leer ni cambiar el perfil de otra.
- [ ] No se guarda un contacto sin autorización.
