# Spec 04 · Anuncios, aliados y perfil

Historias: HU-15 a HU-19 y HU-32 a HU-34 ([EP4](../historias/04-anuncios-aliados-perfil.md)).

Reglas: D9–D14. Supuestos: S4, S7, S10. Propuesta: E8.

## Datos
- Anuncio: título, texto, publicado en, urgente, enlace de imagen opcional (https).
- Ficha: tipo (auspiciante, mentor, juez), nombre, descripción, especialidad, organización (opcional), sitio web (opcional, https), enlace de logo, contacto, contacto autorizado, muestra.
- Perfil: nombre, correo, teléfono opcional.

## Comportamiento
- Anuncios: urgentes primero; dentro de cada grupo, el más nuevo primero.
- Un anuncio muestra una imagen como máximo. No hay video.
- Un mentor requiere especialidad.
- El contacto solo se guarda y se muestra si está autorizado.
- Perfil edita nombre y teléfono. El correo no se edita.
- En «Más» hay dos entradas separadas (E8): **Mentores y jueces** (secciones Mentores y Jueces) y **Auspiciantes**.
- Cada ficha muestra sus iniciales en un bloque de color (no hay fotos ni logos oficiales todavía) y abre su detalle.
- El detalle muestra tipo, nombre, especialidad u organización, descripción, sitio web (se abre fuera de la app) y el contacto solo si está autorizado.
- Las fichas ficticias usan nombres inventados, correos `@demo.test` y sitios `example.com`, y llevan la etiqueta «Muestra».

## Criterios de aceptación → verificación

Leyenda: **Auto** = `npm test` · **Reglas** = `npm run test:reglas` (emuladores) · **Producción** = `npm run test:produccion` (proyecto real) · **Manual** = recorrido a mano, con fecha y modo.

| # | Criterio | Historia | Verificación | Estado |
| --- | --- | --- | --- | --- |
| 1 | Urgentes primero y, dentro de cada grupo, el más nuevo primero | HU-15 | Auto › «anuncios: urgentes primero y luego los más nuevos»; Manual ([captura](../capturas/12-anuncios.jpg)) | ✓ |
| 2 | Todas las cuentas ven los mismos anuncios | HU-15 | Reglas: `anuncios` se lee con cualquier sesión; Manual con dos cuentas (Avance 3) | ✓ |
| 3 | Un anuncio tiene una imagen como máximo, por enlace https | HU-15 | Auto › «D11: la imagen de un anuncio debe ser un enlace https»; Reglas › «D11…» | ✓ |
| 4 | Un mentor necesita especialidad | HU-16 | Auto › «un mentor necesita especialidad» | ✓ |
| 5 | Una ficha sin autorización no guarda ni muestra contacto | HU-17 | Auto y Reglas › «D10: …» | ✓ |
| 6 | El perfil edita nombre y teléfono; el correo no se edita | HU-18 | Manual web 14-dic contra Firebase ([captura](../capturas/14-perfil.jpg)); Reglas › «D4: el perfil propio admite solo los datos pactados» | ✓ |
| 7 | Una cuenta no puede leer el perfil de otra | HU-19 | Reglas › «D14: …»; Producción › «D14: no lista perfiles ajenos» | ✓ |
| 8 | Mentores y jueces, y auspiciantes, se ven en pantallas separadas | HU-32, HU-33 | Manual web 14-dic contra Firebase ([mentores](../capturas/13-mentores.jpg), [auspiciantes](../capturas/13c-auspiciantes.jpg)) | ✓ |
| 9 | Tocar una ficha abre su detalle completo | HU-34 | Manual web 14-dic ([mentor](../capturas/13b-ficha-mentor.jpg), [auspiciante](../capturas/13d-ficha-auspiciante.jpg)) | ✓ |
| 10 | Una ficha guarda organización y sitio web; el sitio debe ser https | HU-34 | Auto › «E8: el sitio web de una ficha debe ser https»; Reglas › «E8: …» (escrita; sin Java no se corrió); reglas publicadas y 13 fichas escritas con la cuenta administradora real (`npm run cargar-muestras`) | ✓ |
| 11 | Las fichas de muestra cumplen la misma validación que las del administrador | HU-32, HU-33 | Auto › «el contenido de muestra pasa la misma validación…» | ✓ |

Detalle de cada recorrido: [verificacion.md](../verificacion.md).
