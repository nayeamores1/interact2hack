# Brief · Interact2Hack · Modo Crear

Nayeli Amores y Nahim Escudero · Avance 2.

**Estado:** Modo Crear aprobado por el equipo el 27 de noviembre de 2026, antes del commit. La aprobación cubre valores visuales, componentes, referencias, Mi ruta como propuesta y aparición de Nooby. Esta dirección responde a la solicitud de una identidad de medios interactivos más expresiva.

## Personalidad y uso

**Expresiva, experimental e intencional.** La app representa una carrera de Diseño de Medios Interactivos: composición visual, programación creativa, animación, sonido y juego. Debe sentirse como entrar a un espacio para crear, además de resolver las consultas prácticas del evento.

Asistentes y público interesado la consultan entre actividades, desde teléfonos diversos y con poco tiempo. Parte del público no conoce el campus; la conectividad sigue pendiente ([P07, P17 y P18](../cliente/respuestas.md)). Agenda, retos y mapa mantienen prioridad. Registro abierto, Google, teléfono opcional y consulta con cuenta por preferencia del cliente permanecen.

Al abrirla, Nooby aparece desde el centro y crece hasta su tamaño final. El gesto introduce la idea de activar algo propio. El usuario debe sentir curiosidad, energía y libertad para elegir, sin que el movimiento bloquee la consulta. Textos y controles siguen siendo claros.

## Concepto: una mesa de edición creativa

«Modo Crear» combina clips, marcas de tiempo, trazos de dibujo, geometría y guiños al código y al juego. La variación tiene una función: la agenda representa una secuencia; los retos representan disciplinas distintas; Mi ruta reúne una selección personal.

| Decisión | Propuesta concreta | Intención |
| --- | --- | --- |
| Base | Lienzo neutro y tinta azul profunda | Orden y sobriedad sin una atmósfera corporativa |
| Acentos | Cobalto, coral, menta, amarillo y lila | Ritmo, selección y diferenciación de disciplinas |
| Tipografía | Space Grotesk local para titulares y acciones; cuerpo de sistema; datos monoespaciados | Identidad de estudio creativo y lectura útil |
| Apertura | Portal geométrico; Nooby aparece del centro, escala de forma uniforme y se asienta | Dar presencia a la mascota sin redibujarla |
| Agenda | Actividades como clips con perforaciones, regla temporal y onda gráfica | Relacionar la consulta con el lenguaje audiovisual |
| Diseño | Pieza azul de borde orgánico y trazo libre | Composición y exploración visual |
| Programación | Bloque menta con margen técnico y signo de código | Estructura y construcción |
| Videojuegos | Pieza amarilla con borde píxel y mando dibujado | Juego, interacción y carácter |
| Mi ruta | Selecciones como clips, con superposición advertida | Función propia vinculada al lenguaje de edición |

No se usa una tarjeta idéntica para todo. La jerarquía común permanece en títulos, metadatos y acciones; las superficies cambian según su función. Las ondas, trazos y mandos son decorativos, no gráficos de datos ni controles falsos. No se sustituye la navegación clara por metáforas difíciles de entender.

## Marca y Nooby

Los cinco [originales](marca/ORIGINALES.md) permanecen intactos. El logo plano se coloca sobre placa azul oscura para conservar su legibilidad. Nooby mantiene imagen, rasgos, color y proporción. La animación transforma el tamaño de visualización de la imagen completa, con escala uniforme en ambos ejes; no altera sus píxeles ni genera nuevas poses.

Apertura de 1250 ms, una sola vez: escala 0,12 → 1,06 → 1, opacidad de entrada y traslación vertical de 16 a 0. El origen es el centro. El leve sobrepaso da una sensación de aparición; al terminar queda quieto y completo. Hay botón «Repetir entrada» en el board. Con movimiento reducido se muestra directamente la imagen final, sin escala ni destellos. El splash real no debe esperar la animación para permitir continuar.

## Referencias activas guardadas

| Imagen | Procedencia | Qué se toma / qué se evita |
| --- | --- | --- |
| [07-composicion-cooperhewitt.png](referencias/07-composicion-cooperhewitt.png) | Cooper Hewitt, Smithsonian Design Museum, portada de [Design at Home Activity Book](https://www.cooperhewitt.org/wp-content/uploads/2020/06/CooperHewitt_DesignAtHome_ActivityBook.pdf), página 1 renderizada localmente; publicación física, no app | Contraste de escala, superposición y geometría para una identidad de diseño. No se copian composición, marcas ni colores exactos |
| [08-timeline-blender.png](referencias/08-timeline-blender.png) | Imagen «Timeline interface» del [manual oficial de Blender 3.6](https://docs.blender.org/manual/en/3.6/editors/timeline.html), descargada desde la documentación | Marcas de tiempo, fotogramas y secuencia para agenda y Mi ruta. No se replica un editor ni se añade edición de video |
| [09-color-p5js.png](referencias/09-color-p5js.png) | Captura de la [página Color de p5.js](https://p5js.org/examples/Shapes-And-Color-Color/), Processing Foundation y colaboradores; autoría del ejemplo indicada en la página | Combinación de lectura clara con controles expresivos y actitud de experimentación. No se copian interfaz ni código del ejemplo ni se añade p5.js a la app |

Son referencias académicas atribuidas, no fondos ni recursos de pantalla de la app. No se afirma una licencia abierta común para todas. Las referencias 01–03 del evento se conservan como antecedentes. Las referencias 04–06 de la bitácora descartada se archivan localmente en `insumos/referencias-bitacora-descartada/`, fuera de la entrega. Ninguna de ellas guía la identidad actual. La portada 01 sigue aportando la evidencia de fechas anunciadas citada por el PRD.

## Exploración y alternativa a Stitch

Stitch no figura entre las herramientas disponibles. Se usa la alternativa permitida: el agente explora y construye la propuesta desde el brief y referencias, en HTML/CSS.

1. Se revisó el comentario del equipo: cambiar colores y añadir fichas no bastaba; faltaban lenguaje propio y una apertura con protagonismo de Nooby.
2. Se investigaron composición gráfica, edición audiovisual y programación creativa, y se guardaron las tres imágenes activas anteriores.
3. Se diseñaron variantes funcionales distintas: clips de agenda, pieza orgánica de Diseño, bloque de Programación y borde píxel de Videojuegos.
4. Se incorporó Space Grotesk desde Google Fonts como fuente local, sin modificaciones y con su [licencia y procedencia](fuentes/PROCEDENCIA.md). Se deja de usar la tipografía editorial de la bitácora y la condensada de la referencia del evento.
5. Se construyó la apertura central con escala uniforme y un control de repetición. El único script del HTML reinicia esa animación; no implementa una app ni guarda datos.
6. Se mantuvo la función propia Mi ruta y su demostración nativa; se revisaron contraste, toque, estados, fases de la apertura y movimiento reducido. [Resultados](VERIFICACION.md).

## Funcionalidad propia y contenido

Mi ruta permite seleccionar actividades, ordenarlas por horario y advertir superposiciones; es propuesta del equipo y no una exigencia confirmada del cliente. [E1–E6 del PRD](../prd/interact2hack.md#mi-ruta--propuesta-del-equipo) separan su contrato del alcance confirmado. Guardar no reserva cupo ni acredita asistencia. La demo usa dos intervalos ficticios; no sincroniza con Agenda y se restablece al recargar. Persistencia y lógica general corresponden al Avance 3 si se valida su alcance.

Diseño, Programación y Videojuegos siguen como categorías provisionales de la edición anterior. No se muestran retos de patrocinadores sin confirmar. Horarios y actividades son muestra. Las confirmaciones de calendario, plano, sedes, aforo, conectividad y privacidad permanecen pendientes.

## Valores aprobados

Los valores exactos, pares de contraste, tamaños, formas, componentes y movimiento están en [DESIGN.md](../../DESIGN.md) y se muestran en el [brand board](brand-board.html). El equipo aprobó esta propuesta concreta antes del commit, conforme a la consigna. Las confirmaciones operativas y la validación de Mi ruta con cliente/docente siguen abiertas.
