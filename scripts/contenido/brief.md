# Brief · Interact2Hack · Modo Crear sobre Señal Neón

Nayeli Amores y Nahim Escudero · actualizado para el proyecto final, 15 de diciembre de 2026.

## Qué cambió

En el Avance 2 el equipo propuso «Modo Crear» con una paleta clara propia. La retroalimentación pidió acercar la paleta a la marca sin perder el concepto. Ahora vuelven los colores, las fuentes y las esquinas rectas del brand board oficial «Señal Neón». El concepto se mantiene.

## Personalidad y uso

**Expresiva, experimental e intencional.** La app representa una carrera de Diseño de Medios Interactivos.

Se consulta entre actividades, desde teléfonos distintos y con poco tiempo. Parte del público no conoce el campus. La conectividad sigue sin diagnóstico ([P07, P17 y P18](../cliente/respuestas.md)).

## Concepto: una mesa de edición creativa

| Decisión | En la app | Intención |
| --- | --- | --- |
| Base negra | Fondo `#050307` en todo | Que la marca se reconozca |
| Una señal morada | Un bloque sólido por vista | Saber dónde actuar |
| Lima escaso | «Ahora», pestaña activa, éxito | Que lo vivo salte a la vista |
| Titulares condensados | Big Shoulders Display | Voz del evento |
| Lectura | Sora | Claridad |
| Agenda | Clips junto a una línea de tiempo | Relación con lo audiovisual |
| Retos | Diseño: banda y diagonal. Programación: margen y `</>`. Videojuegos: borde doble y píxeles | Distinguir sin depender del color |
| Apertura | Nooby aparece desde el centro y crece | Dar presencia a la mascota |

Los valores exactos están en [DESIGN.md](../../DESIGN.md) y se ven más abajo, en este mismo archivo.

## Marca y Nooby

- Se usan los [originales](marca/ORIGINALES.md) sin modificar.
- El logo va directo sobre negro.
- Nooby solo cambia de tamaño, igual en ambos ejes.
- Con «reducir movimiento», aparece quieto y completo.

## Referencias

| Imagen | Procedencia | Qué se toma / qué se evita |
| --- | --- | --- |
| [07-composicion-cooperhewitt.png](referencias/07-composicion-cooperhewitt.png) | Cooper Hewitt, Smithsonian Design Museum, portada de [Design at Home Activity Book](https://www.cooperhewitt.org/wp-content/uploads/2020/06/CooperHewitt_DesignAtHome_ActivityBook.pdf). Publicación física, no app | Contraste de escala y geometría. No se copian composición, marcas ni colores |
| [08-timeline-blender.png](referencias/08-timeline-blender.png) | Imagen «Timeline interface» del [manual de Blender 3.6](https://docs.blender.org/manual/en/3.6/editors/timeline.html) | Marcas de tiempo y secuencia para la agenda. No se replica un editor |
| [09-color-p5js.png](referencias/09-color-p5js.png) | [Página Color de p5.js](https://p5js.org/examples/Shapes-And-Color-Color/), Processing Foundation y colaboradores | Experimentar con controles claros. No se copia interfaz ni código |

Son referencias académicas atribuidas. No son recursos de pantalla. Las imágenes 01–03 son del material del evento; la 01 respalda las fechas anunciadas.

## Brand board

- Brief y brand board son **un solo archivo**: `docs/diseno/brief-y-brand-board.html`. Incluye logo, Nooby, referencias, fuentes y anime.js.
- El texto del brief se escribe en `scripts/contenido/brief.md` y se incrusta al generar.
- Se genera con `npm run brand-board` desde [`tokens.ts`](../../src/tema/tokens.ts).
- anime.js (licencia MIT) solo anima el brand board. La app usa `react-native-reanimated`.

## Mi ruta

Propuesta del equipo: elegir momentos y ver cruces, como armar una secuencia propia. Autorizada por el equipo el 3 de diciembre de 2026; falta registrar la confirmación del docente. Contrato en [E1–E6 del PRD](../prd/interact2hack.md#7-mi-ruta--propuesta-del-equipo).

## Exploración

En el Avance 2, Stitch no estaba disponible y se usó el plan B de la consigna: explorar y construir en HTML. Esa versión queda en el historial de Git.
