# EP5 · Administración y Firebase

Que la organización mantenga el contenido sin tocar código, y que los permisos los dé la base de datos.
Spec: [05 · Administración y Firebase](../specs/05-administracion-y-firebase.md).

### HU-20 · Editar el contenido sin código
- **Como** administrador, **quiero** crear, editar y borrar actividades, retos, sedes, anuncios y fichas desde la app, **para** mantener la guía.
- **Decisión:** D5, D16, S5. **Nivel:** 2.
- **Estado:** hecha. [Captura del editor](../capturas/18b-admin-editar.jpg) · [borrar con confirmación](../capturas/18-admin-borrar.jpg).

### HU-21 · Publicar un anuncio al momento
- **Como** administrador, **quiero** publicar un anuncio y marcarlo urgente, **para** avisar de un cambio en el evento.
- **Decisión:** D13, S7. **Nivel:** 2.
- **Estado:** hecha.

### HU-22 · Ver el total de cuentas
- **Como** administrador, **quiero** ver cuántas cuentas hay, sin ver sus datos, **para** medir el interés.
- **Decisión:** D19, S9. **Nivel:** 2.
- **Estado:** hecha. [Captura](../capturas/17-admin.jpg).

### HU-23 · Que registrarse no dé permisos
- **Como** organización, **quiero** que nadie se vuelva administrador, mentor ni juez al registrarse, **para** proteger el contenido.
- **Decisión:** D15. **Nivel:** 1.
- **Estado:** hecha (regla `admins/{uid}` cerrada; los administradores se crean en la consola).

### HU-24 · Cargar contenido de muestra
- **Como** administrador, **quiero** cargar el contenido de muestra en una sección vacía, **para** probar la app mientras llega el oficial.
- **Decisión:** S6 y la regla de la entrega sobre datos de prueba. **Nivel:** 2.
- **Estado:** hecha en el panel y con `npm run cargar-muestras`.
