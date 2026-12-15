# Spec 04 · Anuncios, aliados y perfil

Historias: HU-15 a HU-19, HU-32 a HU-34, HU-37 y HU-38 ([EP4](../historias/04-anuncios-aliados-perfil.md)).

Reglas: D9–D14. Supuestos: S4, S7, S10. Propuestas: E8, E11.

## Datos
- Anuncio: título, texto, publicado en, urgente, enlace de imagen opcional (https).
- Ficha: tipo (auspiciante, mentor, juez), nombre, descripción, especialidad, organización (opcional), sitio web (opcional, https), enlace de logo (auspiciantes), enlace de foto (mentores y jueces, opcional, https), contacto, contacto autorizado, muestra.
- Perfil: nombre, correo, teléfono opcional.

## Comportamiento
- Anuncios: urgentes primero; dentro de cada grupo, el más nuevo primero.
- Un anuncio muestra una imagen como máximo. No hay video.
- Un mentor requiere especialidad.
- El contacto solo se guarda y se muestra si está autorizado.
- Perfil edita nombre y teléfono. El correo no se edita.
- La barra tiene la pestaña **Aliados** (E11), con un selector de tres opciones: **Mentores**, **Jueces** y **Auspiciantes**, cada una con su cantidad. Abre en Mentores. Mentores, jueces y auspiciantes ya no están en «Más».
- Cada ficha muestra la vista previa de la foto o del logo (cuadro de 72, borde del color de su tipo). Sin enlace, o si la imagen no carga, las iniciales en su bloque de color. Tocarla abre el detalle, que muestra la imagen en grande.
- Mentores y jueces en orden alfabético; auspiciantes también, porque los niveles no están confirmados (S10).
- El detalle muestra tipo, nombre, especialidad u organización, descripción, sitio web (se abre fuera de la app) y el contacto solo si está autorizado.
- Las fichas ficticias usan nombres inventados, correos `@demo.test`, sitios `example.com` e ilustraciones generadas por DiceBear en lugar de fotos o logos, y llevan la etiqueta «Muestra».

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
| 8 | Mentores y jueces, y auspiciantes, se ven por separado (desde el 14-dic, en la pestaña Aliados, criterio 12) | HU-32, HU-33 | Manual web 14-dic contra Firebase ([mentores](../capturas/13-mentores.jpg), [auspiciantes](../capturas/13c-auspiciantes.jpg)) | ✓ |
| 9 | Tocar una ficha abre su detalle completo | HU-34 | Manual web 14-dic ([mentor](../capturas/13b-ficha-mentor.jpg), [auspiciante](../capturas/13d-ficha-auspiciante.jpg)) | ✓ |
| 10 | Una ficha guarda organización y sitio web; el sitio debe ser https | HU-34 | Auto › «E8: el sitio web de una ficha debe ser https»; Reglas › «E8: …» (escrita; sin Java no se corrió); reglas publicadas y 13 fichas escritas con la cuenta administradora real (`npm run cargar-muestras`) | ✓ |
| 12 | La pestaña Aliados separa Mentores, Jueces y Auspiciantes | HU-37 | Manual web 14-dic contra Firebase: [mentores](../capturas/13-mentores.jpg), [jueces](../capturas/13e-jueces.jpg), [auspiciantes](../capturas/13c-auspiciantes.jpg); «Más» ya no los lista ([captura](../capturas/11-mas.jpg)) | ✓ |
| 13 | Cada ficha muestra la foto o el logo antes de abrirla; sin imagen, las iniciales | HU-38 | Manual web 14-dic: foto en la lista y en el [detalle](../capturas/13f-ficha-juez.jpg). Sin imagen se usan las iniciales (`FotoAliado`) | ✓ |
| 14 | La foto solo se guarda por enlace https | HU-38 | Auto › «E11: …»; Reglas › «E11: una ficha guarda la foto https» (escrita; sin Java no se corre). Reglas publicadas y 13 fichas con imagen escritas en el proyecto real; Producción 10 de 10 | ✓ |
| 11 | Las fichas de muestra cumplen la misma validación que las del administrador | HU-32, HU-33 | Auto › «el contenido de muestra pasa la misma validación…» | ✓ |

Detalle de cada recorrido: [verificacion.md](../verificacion.md).
