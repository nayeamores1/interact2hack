# Spec 04 · Anuncios, aliados y perfil

Reglas: D9–D14. Supuestos: S4, S7, S10.

## Datos
- Anuncio: título, texto, publicado en, urgente, enlace de imagen opcional (https).
- Ficha: tipo (auspiciante, mentor, juez), nombre, descripción, especialidad, enlace de logo, contacto, contacto autorizado, muestra.
- Perfil: nombre, correo, teléfono opcional.

## Comportamiento
- Anuncios: urgentes primero; dentro de cada grupo, el más nuevo primero.
- Un anuncio muestra una imagen como máximo. No hay video.
- Un mentor requiere especialidad.
- El contacto solo se guarda y se muestra si está autorizado.
- Perfil edita nombre y teléfono. El correo no se edita.

## Criterios de aceptación
- [ ] Todas las cuentas ven los mismos anuncios.
- [ ] Una ficha sin autorización no muestra contacto.
- [ ] Una cuenta no puede leer el perfil de otra (prueba de reglas).
