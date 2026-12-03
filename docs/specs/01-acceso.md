# Spec 01 · Splash, acceso y privacidad

Reglas: D1–D4, D14, D15, D17, D18. Supuestos: S1, S4.

## Comportamiento
- El splash muestra logo y Nooby. Dura lo que la entrada (1250 ms) y se salta con un toque.
- Sin sesión solo se ven: Ingresar, Crear cuenta y Privacidad.
- Crear cuenta pide nombre, correo, contraseña y teléfono opcional.
- No se pregunta por inscripción, pago ni equipo.
- «Continuar con Google» se ve deshabilitado con el texto «Pendiente».
- «Olvidé mi contraseña» envía el correo de recuperación.

## Validación
- Nombre: 2 a 80 caracteres.
- Correo: formato válido.
- Contraseña: 8 caracteres o más.
- Teléfono: vacío, o 7 a 15 dígitos (admite +, espacios y guiones).

## Criterios de aceptación
- [ ] Se crea una cuenta sin teléfono y se entra a Agenda.
- [ ] Un error dice qué campo falla y cómo corregirlo.
- [ ] Cerrar sesión vuelve a Ingresar.
- [ ] Privacidad se abre sin sesión.
