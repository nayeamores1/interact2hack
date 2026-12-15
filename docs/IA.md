# Uso de IA

Qué herramientas usamos, qué les pedimos, qué generaron y qué corregimos. El equipo revisó y aprobó cada entrega antes de subirla.

## Herramientas por avance

| Avance | Herramienta | Para qué |
| --- | --- | --- |
| 1 | Claude | Encontrar huecos en el encargo y ordenar las preguntas al cliente |
| 2 | Codex | Contrastar materiales, redactar documentos, explorar la identidad y construir el HTML |
| 3 | Claude Code | Proponer el plan, restaurar la paleta, reescribir documentos y specs, programar la app, Mi ruta y las reglas, generar el brand board y probar en el emulador |
| 3 | Codex | Revisar el código (hallazgos en [verificacion.md](verificacion.md)) |
| Final | Claude Code (Opus) | Crear el proyecto de Firebase, configurar el harness, corregir fallos, escribir historias y tablas de verificación, probar cada pantalla y tomar las capturas |

**Lo que no hizo la IA:** el logo y Nooby son los archivos originales de la marca. No se generaron ni se editaron ([SHA-256](diseno/marca/ORIGINALES.md)). Las respuestas del cliente son las de la entrevista. La IA no las cambió.

## Prompts principales

| Avance | Prompt (resumido) | Resultado |
| --- | --- | --- |
| 3 | «Planifica el Avance 3 a partir del PRD y la retroalimentación; vuelve a la paleta Señal Neón» | Plan aprobado por el equipo antes de programar |
| 3 | «Programa Mi ruta según E1–E6, primero la spec» | Spec 06 en un commit y el código en el siguiente |
| Final | La consigna completa del proyecto final y la URL del repositorio | Lista de lo que faltaba contra la consigna |
| Final | «Debe quedar la aplicación completa al 100, totalmente funcional, cada módulo debe funcionar» | Recorrido de las 8 secciones y del administrador, en modo demostración y contra Firebase |
| Final | Elegimos la rama `proyecto-final` y aprobamos crear el proyecto de Firebase | Proyecto `interact2hack-usfq`, reglas publicadas, `.env` escrito sin mostrar sus valores |
| Final | «Íconos en la barra, mentores y auspiciantes ficticios en pestañas distintas, e integrar el mapa de la USFQ en 3D» | Íconos (E7), fichas con detalle (E8) y mapa 3D con MapLibre y OpenStreetMap (E9) |
| Final | Capturas del mapa con las sedes marcadas a mano, el plano oficial del campus y Google Maps | Cinco sedes ubicadas con los edificios de OpenStreetMap. El equipo corrigió que Calderón de la Barca no está en el Da Vinci y que el punto 4 es el Teatro Casa Blanca |
| Final | «Corrige las descripciones con referencias internas, quita los avisos y guíame hasta un edificio con mi ubicación» | Descripciones nuevas y «Cómo llegar» con ubicación opcional (E10, A14) |
| Final | «Un ícono en la barra para mentores, jueces y sponsors, divididos en tres, con su foto de vista previa» | Pestaña Aliados con selector y `FotoAliado` (E11) |

## Qué generó el agente en el proyecto final

- `AGENTS.md`, `CLAUDE.md` y `.claude/`: dos skills (`nueva-historia`, `revisar-diseno`) y dos hooks (`proteger-secretos`, `revisar-tokens`).
- `docs/historias/`: 6 épicas y 38 historias, cada una con su decisión del PRD.
- Tablas criterio → verificación en las 6 specs y [verificacion.md](verificacion.md) al día.
- `scripts/cargar-muestras.mjs` y `pruebas/reglas/produccion.test.mjs`, que prueba las reglas contra el proyecto real sin Java.
- Brief y brand board unidos en `docs/diseno/brief-y-brand-board.html`.
- Las capturas de `docs/capturas/`, tomadas en el navegador del escritorio a 375 × 812.

## Qué corregimos (fallos encontrados al probar)

| Fallo | Cómo se encontró | Corrección |
| --- | --- | --- |
| En modo demostración entraba cualquier contraseña de 8 o más caracteres | Al probar el ingreso con una clave equivocada | Se guarda un resumen de la clave al registrarse (`src/logica/claves.ts`) y se añadió la prueba |
| `Marca` y `CampoTexto` tenían un margen y un tamaño de letra fijos | El hook `revisar-tokens` | Se cambiaron por `espacio.s` y `escala.cuerpo.tamano` |
| El error de carga decía «No hay respuesta…», distinto de la voz de DESIGN.md §6 | Al capturar el estado de error | Ahora nombra la sección: «No pudimos cargar los anuncios. Revisa tu conexión y reintenta.» |
| El primer despliegue de reglas falló con 403 | Los permisos del proyecto nuevo tardaron en activarse | Se repitió el despliegue y salió bien |
| El brief y el brand board estaban en dos archivos | Revisión contra la consigna | Se generan juntos en un solo HTML |

## Límites que pusimos al agente

- No pega la configuración de Firebase ni contraseñas en el chat. El hook `proteger-secretos` bloquea leer `.env` y `*.local.json`.
- No sube nada a GitHub sin que lo pidamos.
- Lo que no está en el PRD no se programa. Se anota como supuesto o punto abierto.

## Revisión del equipo

| Integrante | Qué revisó o corrigió de lo que generó la IA |
| --- | --- |
| Nayeli Amores | Ubicación y descripciones de las sedes (corrigió Calderón de la Barca y el Teatro Casa Blanca), el ícono de Agenda, los avisos del mapa que parecían errores, «Cómo llegar» en el campus, el PRD y las historias de sus secciones |
| Nahim Escudero | Las reglas de Firestore y el panel de administración contra el proyecto real, las fichas de aliados y sus fotos, las specs y su tabla de verificación, y el recorrido en Expo Go en el teléfono |
