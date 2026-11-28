# Interact2Hack · Avance 2

**Integrantes:** Nayeli Amores y Nahim Escudero.

Documentación del producto y propuesta visual estática para la guía móvil del evento. Agenda, información general de retos y mapa son la prioridad. Este avance no contiene una aplicación funcional: su implementación comienza en el Avance 3.

## Contenido

```text
README.md
DESIGN.md
docs/
  cliente/respuestas.md
  prd/interact2hack.md
  diseno/
    BRIEF.md
    brand-board.html
    VERIFICACION.md
    referencias/           # Tres láminas JPEG, procedencia en BRIEF.md
    marca/                 # Cinco PNG originales y ORIGINALES.md con SHA-256
    fuentes/               # Big Shoulders Display local, procedencia y licencia OFL
```

Lectura: [respuestas](docs/cliente/respuestas.md) → [PRD](docs/prd/interact2hack.md) → [brief](docs/diseno/BRIEF.md) → [brand board](docs/diseno/brand-board.html) y [DESIGN.md](DESIGN.md).

## Abrir el brand board

Abre `docs/diseno/brand-board.html` con doble clic o con «Abrir archivo» en el navegador. No requiere instalación, servidor ni conexión. Conserva las carpetas `marca/`, `referencias/` y `fuentes/` junto al HTML: todos los recursos usan rutas relativas. En Windows también puedes ejecutar desde la raíz:

```powershell
Start-Process .\docs\diseno\brand-board.html
```

El HTML permite revisar marca, tokens, contrastes, tipografía, espacio, componentes, estados, tres maquetas móviles y referencias. La propuesta 02 incorpora Big Shoulders Display local para títulos y navegación, agenda con línea de tiempo, retos con cabeceras geométricas y splash con órbitas decorativas. El texto de lectura conserva la fuente del sistema. Es estático: los botones de muestra no autentican, no navegan entre pantallas ni guardan datos. Los enlaces del documento sí abren secciones y archivos locales. Las horas, actividades y retos ficticios están rotulados como muestra.

## Fuentes y decisiones

Se revisaron la consigna, el PDF del Avance 1, las respuestas previas, las tres transcripciones, el PDF de recursos, los ejemplos de PRD y DESIGN y ambos brand boards entregados. Los insumos se conservan localmente en `insumos/`, excluidos de Git para no entregar transcripciones ni ejemplos como trabajo del equipo. `tmp/` contiene extracciones, scripts y capturas de verificación, también excluidos.

Las aclaraciones actuales prevalecen: Google solicitado, teléfono opcional, registro abierto y cuenta exigida para consultar por preferencia del cliente; retos informativos generales, equipos y entregas fuera de la app. Logo y Nooby ya recibidos y copiados sin modificación. El brief atribuye las referencias y diferencia la guía para el sitio de los requisitos móviles.

Las láminas incrustadas del recurso visual anuncian 19–21 de febrero de 2027 en campus Cumbayá. Organización debe ratificar vigencia, horario, duración, aforo, conectividad y nomenclatura/ubicación de sedes con un plano oficial. Las ambigüedades y sus responsables están en las respuestas y sección 9 del PRD.

## Uso real de IA

El PDF del Avance 1 declara uso de Claude para encontrar huecos y ordenar las preguntas, revisadas entonces por el equipo. Para este avance se utilizó Codex para leer y contrastar insumos, sintetizar respuestas con las aclaraciones recibidas, redactar el PRD con trazabilidad, proponer el sistema visual, escribir el HTML y los documentos, extraer referencias ya incluidas en el material y ejecutar comprobaciones locales.

Stitch no está disponible entre las herramientas de esta sesión. Se aplicó la alternativa de la consigna: exploración por el agente a partir del brief y recursos entregados, documentada en BRIEF.md. No se generaron ni modificaron el logo o Nooby con IA. El refinamiento visual solicitado por el equipo se hizo en HTML/CSS; los WOFF2 de Big Shoulders Display se extrajeron intactos del recurso recibido y se adjuntó su licencia OFL original. La propuesta 02 y el ajuste final de categorías provisionales fueron revisados y aceptados en esta conversación antes de su commit. La verificación técnica se realizó con herramientas locales; el visto bueno visual fue comunicado por la persona que representa al equipo en este chat.

## Verificación e historial

Resultados, alcance y límites de la revisión: [VERIFICACION.md](docs/diseno/VERIFICACION.md). Se comprobaron archivos y enlaces locales, trazabilidad de reglas, integridad binaria de marca, contraste y tamaños táctiles, además de inspeccionar las tres maquetas en navegador.

La carpeta inicial no tenía `.git`; se inició un repositorio local conservando los insumos. Historial local: respuestas → PRD → corroboración adicional de fechas del recurso visual → sistema de diseño con README. El sistema visual se registra después del visto bueno comunicado en esta conversación, conforme a la consigna. Repositorio del equipo autorizado en esta conversación: [nayeamores1/interact2hack](https://github.com/nayeamores1/interact2hack), conectado como `origin`, rama `main`. Se utiliza el repositorio existente y se conserva su visibilidad. Queda pendiente entregar este enlace en D2L y, si es privado, dar acceso al docente.
