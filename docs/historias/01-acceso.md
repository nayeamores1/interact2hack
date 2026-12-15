# EP1 · Acceso

Que cualquier persona pueda entrar a la guía con una cuenta propia, sin que eso le dé permisos de más.
Spec: [01 · Splash, acceso y privacidad](../specs/01-acceso.md).

### HU-01 · Ver la marca al abrir
- **Como** persona sin sesión, **quiero** ver el logo y a Nooby al abrir la app, **para** reconocer el evento.
- **Decisión:** D17. **Nivel:** 2.
- **Estado:** hecha. [Captura](../capturas/01-splash.jpg).

### HU-02 · Crear una cuenta
- **Como** persona interesada, **quiero** crear una cuenta con nombre, correo, contraseña y teléfono opcional, **para** consultar la guía.
- **Decisión:** D1, D4, S1. **Nivel:** 1.
- **Estado:** hecha, contra Firebase Authentication. [Captura](../capturas/04-registro-errores.jpg).

### HU-03 · Ingresar y recuperar la contraseña
- **Como** cuenta general, **quiero** ingresar con mi correo y pedir un enlace si olvido la contraseña, **para** volver a la guía.
- **Decisión:** D2, S1. **Nivel:** 1.
- **Estado:** hecha. [Captura](../capturas/02-ingresar.jpg) · [error](../capturas/03-ingresar-error.jpg).

### HU-04 · Leer la privacidad sin cuenta
- **Como** persona sin sesión, **quiero** leer qué datos se guardan, **para** decidir si me registro.
- **Decisión:** D18. **Nivel:** 2.
- **Estado:** hecha como borrador; falta la aprobación de la universidad (A6). [Captura](../capturas/16-privacidad.jpg).

### HU-05 · Cerrar sesión
- **Como** cuenta general, **quiero** cerrar sesión desde Más o Perfil, **para** dejar el teléfono sin mi cuenta.
- **Decisión:** S4. **Nivel:** 2.
- **Estado:** hecha.

### HU-06 · Ingresar con Google
- **Como** persona interesada, **quiero** entrar con mi cuenta de Google, **para** no crear otra contraseña.
- **Decisión:** D3. **Nivel:** 2.
- **Estado:** **en la app instalada.** Expo Go no admite el inicio de sesión nativo de Google, así que funciona solo en el APK generado con EAS Build. En Expo Go el botón se ve deshabilitado con «Solo en la app instalada». Punto abierto A13.
- **Criterios:** en el APK, «Continuar con Google» abre la elección de cuenta y entra a Agenda; la primera vez se crea el perfil con el nombre y el correo de Google; si la persona cancela, no aparece ningún error.
