# Verificación · Avance 2

27 de noviembre de 2026 · Revisión técnica del agente y visto bueno visual comunicado en esta conversación. Se verificó la entrega documental y el HTML estático; no una app funcional. Revisión actual: propuesta visual 02 tras los comentarios del equipo sobre dar más carácter a la base.

## Respuestas y evidencia

- Se conservaron las 21 preguntas originales del cuestionario y las complementarias P22 y P23. Se contrastaron con el PDF del Avance 1 y las tres transcripciones. Se aplicaron las aclaraciones actuales sin elevar los ejemplos de conversación a requisitos.
- Se registró Google solicitado, teléfono opcional, registro abierto, consulta con cuenta por preferencia del cliente, retos generales y gestión externa de equipos y soluciones.
- Se inspeccionó visualmente el PDF de recursos y sus enlaces extraídos. Su índice no confirma datos operativos ni contiene plano. El sitio de la presentación no fue accesible en línea; las láminas incrustadas del HTML local sí se pudieron inspeccionar.
- La portada guardada como `referencias/01-portada.jpg` anuncia 19–21 de febrero de 2027 en campus Cumbayá, USFQ. Se corrigieron respuestas y PRD con esa evidencia adicional. Vigencia y horarios por ratificar; duración exacta, aforo, conectividad y nomenclatura de sedes siguen pendientes. No se deduce la duración en horas de las tres fechas.

## PRD

- Nueve secciones y ocho secciones de producto descritas con función, información y mantenimiento.
- Diecinueve reglas D1–D19 con enlaces a preguntas de origen. Preferencias y restricciones diferenciadas de propuestas, opciones y puntos abiertos.
- Agenda, retos y mapa conservan prioridad. Los nombres de las tres tecnologías exigidas aparecen únicamente en requisitos no funcionales. No hay épicas ni historias.
- Responsables nominales, formato de exportación y datos operativos pendientes figuran con la persona o área que debe responder.

## Marca y referencias

- Cinco archivos PNG copiados y comparados byte a byte contra los insumos. SHA-256 registrado en [ORIGINALES.md](marca/ORIGINALES.md).
- Tres imágenes JPEG extraídas sin modificación de los datos incrustados en el HTML entregado; todas son láminas de presentación, no apps. Procedencia, caption y uso en [BRIEF.md](BRIEF.md).
- Se inspeccionaron logo plano, variante volumétrica, mascota completa e ícono. El board usa el logo plano y la mascota completa sin filtros ni deformación.
- Stitch no disponible: se documentó el plan B de la consigna. No se atribuye una exploración a una herramienta que no se utilizó.

## HTML y maquetas

- Apertura directa mediante archivo local en Microsoft Edge con Playwright, sin servidor ni red. Nueve apariciones de imágenes cargadas correctamente; cero errores de página.
- Se capturaron e inspeccionaron splash, agenda y retos. No se observaron superposiciones ni recortes de texto; las tarjetas y la navegación se leen completas. Los datos de muestra se identifican en cada pantalla.
- Se revisaron anchos de ventana de 320, 360, 390, 768 y 1440. El documento no desborda horizontalmente; las tres maquetas no presentan desbordamiento interno. A 320 el marco se adapta al ancho disponible.
- En la última versión se midieron todos los enlaces, botones y campos visibles: ningún control menor a 44 × 44. Botón principal: mínimo 48 de alto. Foco verificado en navegación por teclado: contorno sólido de 3.
- Se calcularon 25 pares admitidos de color por luminancia relativa sRGB: mínimo 4,83:1 (violeta sobre superficie elevada). Sobre botones: tinta/lima 13,27:1; tinta/lima presionada 8,77:1; tinta/violeta 5,83:1; tinta/violeta presionado 7,93:1.
- Se inspeccionaron colores computados y fondos de 300 elementos con texto renderizado: cero relaciones inferiores a 4,5:1; mínimo observado 4,83:1. La tabla documenta también combinaciones permitidas que no aparecen en esta muestra. Los colores internos de los originales y de las referencias no se evalúan como texto de interfaz.
- Se comprobaron los 14 tokens de color entre el HTML y DESIGN.md; espacio, radio, tipografía y toque usan las mismas escalas. Estados de carga, vacío, error, éxito, aviso y selección se expresan con texto. Teléfono etiquetado como opcional y error de campo asociado a su descripción.
- Se verificó la carga local de Big Shoulders Display en pesos 700 y 900; ambos figuran como `loaded`. Títulos y navegación usan esta familia; los párrafos mantienen la fuente del sistema. Se incluyen WOFF2 intactos, procedencia, SHA-256 y licencia OFL original.
- Se actualizó la maqueta de retos a Diseño, Programación y Videojuegos, por indicación del equipo, rotuladas como categorías provisionales de la edición anterior. Los posibles retos de patrocinadores se documentan en el brief y no se muestran en la maqueta. Se repitió la revisión visual, de contraste y de dimensiones tras el ajuste.
- La propuesta 02 añade línea de tiempo con filas abiertas en agenda, cabeceras gráficas en retos, iconos con etiquetas en navegación y órbitas decorativas en splash. Se inspeccionaron las capturas actualizadas; el logo y Nooby permanecen sin modificación.
- En los cinco anchos revisados se volvieron a medir todos los controles visibles: cero dimensiones menores a 44 y cero maquetas con desbordamiento horizontal.
- HTML sin scripts, fuentes remotas ni dependencias. Botones de catálogo y maquetas son muestras estáticas: no se probaron autenticación, navegación de app ni persistencia porque pertenecen al Avance 3.

## Enlaces y archivos

Los destinos relativos del HTML y los enlaces locales de los documentos se revisaron contra el disco, incluidas anclas de preguntas del PRD. El enlace externo de la presentación queda atribuido, pero no se declara verificado en línea. La licencia OFL se obtuvo del archivo oficial de Google Fonts y está incluida localmente; no se necesita acceder a ese enlace al abrir el board. Insumos y archivos temporales se mantienen locales y excluidos de Git. No hay proyecto de aplicación ni paquetes instalados en la entrega.

## Git y revisión final

Se inició Git porque la carpeta no contenía un repositorio. No había cambios versionados que conservar ni remoto que identificar al iniciar. Posteriormente el equipo autorizó usar el repositorio existente `https://github.com/nayeamores1/interact2hack`, conectado como `origin` con la rama `main`. Se revisaron los archivos del historial y el diff, sin errores de espacio en blanco. Commits locales: respuestas → PRD → corroboración documental de fechas. La propuesta visual 02 y el ajuste final de categorías recibieron el visto bueno en esta conversación antes de registrar el sistema visual, referencias, originales y README.

El commit final incluye `DESIGN.md`, `README.md`, `docs/diseno/` y el cierre del punto A11 del PRD. No incluye `insumos/` ni `tmp/`. El visto bueno corresponde al sistema presentado con colores, tipografía, escalas, componentes, navegación y reglas de marca. No se ha creado un remoto ni alterado su visibilidad.

## Límites y pendientes

Las confirmaciones operativas del cliente listadas en el PRD siguen abiertas; la revisión visual de esta entrega quedó cerrada. El destino remoto ya fue autorizado; falta realizar la entrega del enlace en D2L y asegurar acceso al docente si el repositorio es privado. La revisión en dispositivos físicos, ampliación de texto y lector de pantalla se realizará con la implementación del Avance 3; no se afirma que esos ensayos se hayan ejecutado aquí.

## Comprobación final de la entrega

| Requisito de la consigna | Resultado |
| --- | --- |
| README con integrantes, estructura, apertura local y uso real de IA | Completo |
| Respuestas originales y aclaraciones; P22 y P23 conservadas | Completo: 23 preguntas, 21 originales intactas |
| PRD con nueve secciones y ocho secciones de la app | Completo; 19 reglas verificables con fuente |
| Confirmaciones, opciones y puntos abiertos separados | Completo; los datos no confirmados indican responsable |
| Brief con tres adjetivos, público, condiciones, sensación y marca | Completo |
| Al menos tres referencias, una ajena a apps, con procedencia | Completo: tres láminas de presentación |
| Exploración en Stitch o alternativa documentada | Completo: alternativa permitida y documentada |
| Logo y Nooby originales | Completo: cinco PNG comparados byte a byte |
| Brand board con las ocho secciones exigidas | Completo: marca, color, tipografía, espacio, componentes, maquetas, referencias y voz |
| Tres maquetas móviles: splash y dos secciones | Completo: splash, agenda y retos |
| DESIGN.md con nueve secciones y valores coherentes | Completo; cinco principios y mismos tokens que el HTML |
| Contraste, tamaño táctil y estados textuales | Cumple: mínimo 4,83:1 y controles ≥44 × 44 |
| Recursos locales, enlaces y adaptación móvil | Cumple: 83 enlaces locales sin errores, fuentes cargadas y cinco anchos sin desbordamientos |
| Solo documentación y HTML estático; sin app del Avance 3 | Cumple |
| Revisión del sistema antes de su commit y orden del historial | Visto bueno recibido; cierre del sistema después de respuestas y PRD |
| Repositorio GitHub del equipo | Destino autorizado: [nayeamores1/interact2hack](https://github.com/nayeamores1/interact2hack); se conserva su visibilidad |
| Acceso del docente si el repositorio es privado | Verificar con el equipo; no se modificaron colaboradores |
| Enlace entregado en D2L | Pendiente de envío del enlace por el equipo |

**Resultado:** el contenido local del Avance 2 está completo. El repositorio de destino fue autorizado por el equipo. La entrega institucional requiere habilitar acceso al docente si corresponde y enviar el enlace en D2L. Los puntos abiertos con el cliente están documentados y no requieren inventar información para cerrar este avance.
