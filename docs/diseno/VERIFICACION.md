# Verificación · Interact2Hack · Modo Crear

Sistema visual Modo Crear aprobado expresamente por el equipo el 27 de noviembre de 2026 antes del commit. Reemplaza la bitácora descartada por una identidad de medios interactivos. El alcance sigue siendo documentación y brand board local; la app corresponde al Avance 3.

## Diseño y esencia

Se comprobó una dirección coherente de composición gráfica, tiempo, código y juego: titulares Space Grotesk, lienzo neutro y tinta azul profunda, acentos de cobalto, menta, coral, lila y amarillo. La agenda usa clips y una regla temporal; Diseño tiene forma orgánica y trazo libre, Programación un margen técnico y signo de código, Videojuegos un borde píxel y mando. Mi ruta mantiene la metáfora de selección de clips.

Las tres referencias activas son composición gráfica de Cooper Hewitt, timeline del manual de Blender y página Color de p5.js. Se guardaron e inspeccionaron las imágenes; Cooper Hewitt es una publicación física. Procedencia y qué se toma de cada una en [BRIEF.md](BRIEF.md). Las otras referencias se conservan como antecedentes de propuestas anteriores, sin presentarlas como inspiración activa.

## Respuestas y PRD

- Las 21 preguntas originales están intactas; P22 y P23 se conservan. La nueva instrucción y sus ampliaciones se atribuyen al equipo, no al cliente.
- Nueve secciones de PRD, ocho secciones de aplicación y D1–D19 trazables. Sin épicas ni historias.
- Mi ruta E1–E6 sigue como propuesta propia: guardar, ordenar, advertir cruces, horarios incompletos, cambios/retiradas y diferencia entre guardado y reserva.
- Agenda, retos y mapa mantienen prioridad y acceso directo. Google, teléfono opcional, cuenta para consulta por preferencia del cliente y gestión externa de equipos/soluciones permanecen.
- La aparición central de Nooby está documentada sin afirmar que se recibió una animación oficial. La lógica general de Mi ruta, persistencia y aplicación pertenecen al Avance 3.

## Marca y tipografía

Los cinco PNG de marca coinciden byte a byte con los originales; [SHA-256](marca/ORIGINALES.md). Nooby conserva archivo, rasgos, colores y proporciones. Se transforma su tamaño de visualización con escala uniforme y se mantiene completo al terminar.

Space Grotesk variable se guardó localmente desde el repositorio de Google Fonts, sin modificar, con licencia OFL y [procedencia](fuentes/PROCEDENCIA.md). El navegador confirmó estado `loaded`. No se usan Google Fonts remotas al abrir el HTML. Los archivos de fuentes descartados se mantienen en insumos locales y en el historial.

## Apertura central y repetición

Prueba en Edge con las animaciones pausadas en instantes concretos:

| Instante | Resultado de la imagen |
| --- | --- |
| 0 ms | Escala 0,12 en ambos ejes, traslación vertical 16, opacidad 0 |
| 220 ms | Escala aproximada 0,89, imagen visible y centrada |
| 600 ms | Escala aproximada 1,054, leve sobrepaso sin deformación |
| 900 ms | Escala 1,06, traslación 0 |
| 1250 ms | Escala 1, opacidad 1, reposo final |

Se comprobó una iteración de 1,25 segundos. «Repetir entrada» reinicia la animación y se verificó que vuelve a ejecutarse. Con movimiento reducido, incluso después de pulsar Repetir, se obtiene animación none, opacidad 1 y transformación none. La alternativa fija muestra el personaje completo. El script solo reinicia la clase CSS del portal; no autentica, guarda ni transmite datos.

## HTML, contraste y adaptación

- Apertura directa del archivo local en Microsoft Edge, nueve apariciones de imágenes cargadas y cero errores de página.
- Cuatro maquetas capturadas e inspeccionadas: splash, agenda, retos y Mi ruta. Sin superposición de textos ni recortes de información. Se corrigió el destino activo de Retos y se comprobó que su etiqueta actual es Retos.
- Anchos de ventana: 320, 360, 390, 768 y 1440. Documento y maquetas sin desbordamiento horizontal.
- Todos los controles visibles medidos alcanzan 44 × 44 o más; principal 48 de alto, casillas nativas 44 × 44. Foco sólido de 3 con separación 4.
- 47 pares de color calculados: mínimo 4,92:1. Bordes de control ≥3,01:1. Colores computados de 390 elementos con texto renderizado: mínimo observado 4,928:1, cero fallos de 4,5:1. Originales y referencias no se tratan como texto de interfaz.
- Los 18 tokens de color coinciden en HTML y DESIGN.md. Tipografía, espacio, radios, componentes y movimiento se documentan con los valores actuales.
- Etiquetas asociadas, teléfono opcional, errores explicados y estados textuales. No se depende solo del color para distinguir disciplinas, selección o cruce.

## Demostración de Mi ruta

| Acción verificada | Resultado |
| --- | --- |
| Abrir con ambas actividades de muestra seleccionadas | Cruce de 10:30 a 11:00 |
| Desmarcar una | Desaparece cruce y aparece Sin cruces en esta muestra |
| Desmarcar ambas | Estado vacío |
| Seleccionar ambas de nuevo | Vuelve el cruce |
| Foco en una casilla y Espacio | Cambia checked |
| Recargar | Vuelve al estado inicial |

La demo usa dos intervalos conocidos del mismo día con controles HTML y CSS. No es un motor general de horarios, no sincroniza los botones estáticos de Agenda ni persiste selecciones. Los casos de horarios incompletos, fechas distintas, actividades retiradas y datos por cuenta se especifican para el Avance 3, sin declararlos construidos.

## Enlaces, archivos e historial

Se revisaron enlaces locales, anclas, archivos y diff. `insumos/` y `tmp/` siguen excluidos de Git. El logo y Nooby no tienen cambios. La nueva fuente conserva licencia y créditos. El pequeño script de repetición no usa red.

Repositorio existente: [nayeamores1/interact2hack](https://github.com/nayeamores1/interact2hack), rama main. El historial contiene la entrega anterior publicada. La aprobación de esta actualización quedó registrada antes de su commit y publicación, como exige la consigna. No se modifica visibilidad.

## Comprobación de entrega

| Requisito | Estado |
| --- | --- |
| Brief, tres adjetivos, público, condiciones y esencia | Actualizado para Modo Crear |
| Tres referencias pertinentes y al menos una ajena a apps | Tres activas guardadas y atribuidas; una publicación física |
| Exploración de identidad | Plan B permitido, sin atribuir uso a Stitch |
| Nueva funcionalidad | Mi ruta, propuesta E1–E6, demo y maqueta |
| Apertura central de Nooby con crecimiento | Construida y verificada, con repetición y movimiento reducido |
| Ocho apartados del brand board | Completos |
| Al menos tres maquetas | Cuatro |
| DESIGN.md, nueve secciones y ocho secciones de app | Actualizado |
| Accesibilidad y adaptación móvil | Verificadas dentro del alcance indicado |
| README con uso real de IA y apertura local | Actualizado |
| Revisión previa al commit y publicación | Aprobación expresa recibida para Modo Crear |
| Datos oficiales y validación de Mi ruta | Pendientes con responsables en PRD |

## Límites

No se implementó la app del Avance 3 ni se probaron autenticación, servidor, persistencia, dispositivos físicos o lector de pantalla de la app. La revisión de animación y teclado corresponde al HTML local. Calendario, sedes, duración, aforo, conectividad, contenido final y privacidad siguen pendientes con organización. El envío a D2L y acceso del docente en un repositorio privado corresponden al equipo.

## Correcciones de componentes y reglas de marca

Se aplicaron las correcciones recibidas para completar el catálogo, manteniendo la identidad y los tokens aprobados de Modo Crear. El equipo aprobó estos añadidos el 27 de noviembre de 2026 antes de sus commits.

| Corrección | Resultado comprobado |
| --- | --- |
| TarjetaAnuncio | Dos variantes visibles: Aviso y ! Urgente, ambas con título, hora y texto de muestra. Banda coral en urgente; nota D11/D12 |
| TarjetaAliado | Auspiciante de muestra con recuadro para logo y descripción; Mentora de muestra con especialidad. Sin niveles ni contactos personales |
| Nooby en Marca | Mínimo 96 en reposo, splash 240/220, imagen completa, fondos lisos permitidos y restricciones de uso visibles |
| Redacción de aprobación | Fecha del 27 de noviembre de 2026 en README, DESIGN, PRD, brief y verificación; sin referencias al chat |
| Coherencia documental | Contratos de TarjetaAnuncio y TarjetaAliado ajustados en DESIGN; README actualizado con componentes y uso de IA en las correcciones |

Se abrió el archivo local en Microsoft Edge y Google Chrome. En ambos cargaron la fuente Space Grotesk, marca y referencias sin errores. Se comprobaron anchos 320, 375, 390 y 1440: sin desbordamiento de página ni de los bloques nuevos, y sin controles menores a 44 × 44. Se inspeccionaron las capturas de las dos tarjetas a 375 en ambos navegadores. La comprobación de 21 elementos de texto nuevos dio mínimo 4,928:1 y cero fallos por debajo de 4,5:1. El resultado global de contraste también se actualizó tras los añadidos.

No se agregaron colores ni tokens nuevos. Los cinco PNG originales se compararon nuevamente byte a byte; no tienen cambios. Todas las fichas nuevas identifican sus datos como muestra. No se añadieron empresas, personas reales, niveles de auspicio ni datos de contacto. Se revisaron los enlaces locales y el diff sin errores. Insumos y capturas permanecen locales y excluidos del repositorio.

Las correcciones fueron revisadas y aprobadas por el equipo el 27 de noviembre de 2026, de acuerdo con el archivo de correcciones y la consigna. Se registran por separado la incorporación de componentes y el cierre de reglas/redacción. El envío del enlace del repositorio en D2L sigue a cargo del equipo.
