# Interact2Hack · Avance 2

**Integrantes:** Nayeli Amores y Nahim Escudero.

**Propuesta actual: Modo Crear.** Una identidad de medios interactivos basada en composición gráfica, clips, tiempo, código y juego. Se replanteó porque la propuesta de bitácora todavía se percibía como una app genérica de evento. El equipo aprobó esta dirección, sus valores, Mi ruta como aporte propuesto y la apertura de Nooby el 27 de noviembre de 2026 antes del commit.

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
    referencias/       # Cooper Hewitt, Blender, p5.js y antecedentes
    marca/             # Cinco PNG originales y registro SHA-256
    fuentes/           # Space Grotesk local, licencia OFL y procedencia
```

Lectura: [respuestas](docs/cliente/respuestas.md) → [PRD](docs/prd/interact2hack.md) → [brief](docs/diseno/BRIEF.md) → [brand board](docs/diseno/brand-board.html) y [DESIGN.md](DESIGN.md).

## Abrir el brand board

Abre `docs/diseno/brand-board.html` con doble clic o con «Abrir archivo» del navegador. No requiere instalación, servidor ni conexión. Conserva `marca/`, `referencias/` y `fuentes/` junto al HTML: sus rutas son relativas.

```powershell
Start-Process .\docs\diseno\brand-board.html
```

Incluye marca, paleta y contrastes, tipografía, espacios, componentes —incluidos anuncio normal/urgente y fichas de auspiciante/mentor—, estados, referencias y voz, más cuatro maquetas móviles: splash, agenda, retos y Mi ruta. La identidad combina lienzo neutro, tinta azul profunda, cobalto, menta, coral, lila y amarillo. Usa Space Grotesk local en títulos y acciones, y texto de lectura del sistema. La agenda representa clips; cada disciplina tiene forma y tratamiento propios. Se evita tanto el neón de referencia como la composición editorial de la propuesta descartada.

## Aporte nuevo: Mi ruta

Es una propuesta del equipo para guardar actividades de interés, consultarlas por horario y advertir cruces. Está separada de las reglas confirmadas del cliente en [E1–E6 del PRD](docs/prd/interact2hack.md#mi-ruta--propuesta-del-equipo). Guardar no reserva cupo, no inscribe al evento ni acredita asistencia.

La cuarta maqueta permite marcar y desmarcar dos actividades de muestra con casillas HTML nativas; CSS muestra cruce, selección sin cruce o vacío. Puedes usar Tab y Espacio. Los intervalos son conocidos y ficticios; no es un motor general de horarios, no se sincroniza con los botones de Agenda y vuelve al estado inicial al recargar. Los botones de consulta son muestras de diseño. «Repetir entrada» sí reinicia la animación de Nooby mediante un pequeño script local; las casillas de Mi ruta funcionan con controles nativos y CSS.

El Avance 2 sigue siendo documentación y HTML, sin aplicación funcional, autenticación, servidor ni persistencia. La implementación de Mi ruta y sus reglas generales se realizará en el Avance 3 si cliente y docente validan la propuesta. No se añaden épicas ni historias.

## Nooby y marca

Logo y Nooby se conservan byte a byte como fueron recibidos. El logo está sobre una placa oscura para mantener legibilidad. Nooby aparece desde el centro, crece con escala uniforme de 0,12 a 1,06 y se asienta en escala 1. La apertura dura 1250 ms y se reproduce una vez; no altera el archivo, rasgos, colores ni proporciones. El botón «Repetir entrada» permite volver a verla. Con movimiento reducido se muestra inmediatamente completo y fijo. La animación no debe retrasar el acceso a la guía.

## Fuentes y uso real de IA

Se revisaron consigna, PDF del Avance 1, respuestas, transcripciones, PDF de recursos y ejemplos. Los insumos se conservan localmente en `insumos/`, excluidos de Git; los temporales y capturas están en `tmp/`, también excluidos. El historial conserva la propuesta oscura anterior; sus archivos de fuente se archivan localmente, porque ya no forman parte de la tipografía actual.

El PDF del Avance 1 declara uso de Claude para encontrar huecos y ordenar preguntas. En el Avance 2 se usó Codex para contrastar materiales, redactar documentación, explorar identidad, construir el HTML, recopilar referencias y verificar los resultados. La nueva instrucción se incorporó como aporte del equipo, sin presentarla como respuesta confirmada del cliente.

Stitch no está disponible entre las herramientas de esta sesión: se aplica el plan B de la consigna, documentado en el brief. Para la propuesta actual se guardaron referencias de composición gráfica de Cooper Hewitt, timeline de Blender y programación creativa de p5.js. La primera es una publicación física. Las referencias de la bitácora descartada permanecen como antecedentes. Procedencia y qué se toma de cada una en [BRIEF.md](docs/diseno/BRIEF.md). No se generó ni editó la imagen de Nooby con IA; su movimiento se describe con CSS.

También se utilizó un agente de IA para aplicar las correcciones del Avance 2: completar TarjetaAnuncio y TarjetaAliado con datos de muestra, detallar reglas de Nooby, ajustar la redacción de aprobación y verificar el HTML y los documentos. El equipo aprobó estas correcciones el 27 de noviembre de 2026 antes de sus commits.

## Verificación y pendientes

[VERIFICACION.md](docs/diseno/VERIFICACION.md) registra los resultados actuales, con su alcance y límites. Agenda, retos y mapa conservan prioridad. Google solicitado, teléfono opcional, registro abierto y consulta con cuenta por preferencia del cliente permanecen. Equipos y entregas se gestionan fuera de la app.

Diseño, Programación y Videojuegos son categorías provisionales de la edición anterior; los posibles retos de patrocinadores no se dibujan sin confirmar. Organización debe ratificar fechas anunciadas, horarios, sedes, duración, aforo y conectividad. También deben validarse Mi ruta, tratamiento de preferencias personales y privacidad. Esos pendientes figuran con responsables en el PRD.

Repositorio autorizado: [nayeamores1/interact2hack](https://github.com/nayeamores1/interact2hack), `origin`, rama `main`. Historial anterior: respuestas → PRD → corroboración de fechas → sistema de diseño con README. Esta actualización se registra y publica después de la aprobación expresa del equipo, como exige la consigna. No se cambia la visibilidad del repositorio. Envío del enlace a D2L y acceso del docente, si es privado, a cargo del equipo.

Entrega indicada en las correcciones: domingo 29 de noviembre de 2026, 23:59, mediante enlace al repositorio en D2L.
