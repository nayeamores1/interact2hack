# Sistema visual · Interact2Hack · Modo Crear

Nayeli Amores y Nahim Escudero · Avance 2.

**Modo Crear: sistema visual aprobado por el equipo el 27 de noviembre de 2026.** Reemplaza la bitácora descartada por una identidad de medios interactivos: composición, tiempo, código y juego. La aprobación incluye los valores visuales, las variantes de componentes, Mi ruta como propuesta del equipo y la apertura de Nooby, antes de su commit. [Brand board](docs/diseno/brand-board.html) · [Brief](docs/diseno/BRIEF.md) · [PRD](docs/prd/interact2hack.md).

## 1. Principios

1. **Se nota que se crea:** titulares con presencia, formas distintas y referencias al lenguaje audiovisual; la app representa Diseño de Medios Interactivos.
2. **La variación tiene propósito:** agenda como secuencia; Diseño orgánico, Programación técnico y Videojuegos lúdico. Los textos y acciones mantienen patrones estables.
3. **Nooby inaugura la experiencia:** aparece del centro y crece con escala uniforme, conservando el original. El movimiento nunca bloquea la información.
4. **Sobriedad con ritmo:** lienzo neutro y tinta profunda como base; cobalto, menta, coral y amarillo como acentos con roles definidos.
5. **Lo funcional se entiende:** agenda, retos y mapa siguen accesibles; estados con palabras; Guardar no significa reservar ni acreditar asistencia.

## 2. Tokens

Los nombres y valores coinciden con el CSS del brand board. Las dimensiones son px en el HTML y unidades lógicas equivalentes al implementar. Los cambios actualizan ambos archivos.

### Color

| Token CSS | Valor | Uso |
| --- | --- | --- |
| `--fondo` | `#EEECE5` | Lienzo neutro |
| `--superficie` | `#FBFAF5` | Superficie clara |
| `--elevada` | `#DDD9F0` | Lila: selección y pista |
| `--texto` | `#26283B` | Tinta principal |
| `--secundario` | `#4C4D60` | Texto secundario |
| `--primario` | `#2949BA` | Cobalto: acción y Diseño |
| `--primarioPresionado` | `#20378E` | Acción presionada |
| `--sobrePrimario` | `#FFFFFF` | Texto sobre fondos oscuros |
| `--enlace` | `#304AA0` | Enlaces y foco |
| `--enlacePresionado` | `#203279` | Enlace presionado |
| `--borde` | `#717185` | Controles y regla temporal |
| `--exito` | `#225C4A` | Confirmación y guardado |
| `--error` | `#8F3038` | Error explicado |
| `--aviso` | `#714A13` | Aviso y cruce |
| `--menta` | `#D3E3D9` | Menta: Programación |
| `--coral` | `#F1C4B0` | Coral: acento y clip |
| `--amarillo` | `#EAD58E` | Amarillo: Videojuegos y activo |
| `--placaMarca` | `#202232` | Placa de marca y navegación |

Blanco solo sobre los fondos oscuros documentados. Texto en tinta o color semántico sobre superficies opacas claras; no sobre dibujos. En Diseño y actividad actual: fondo cobalto, texto blanco; etiqueta clara con tinta. Navegación oscura con texto blanco, destino activo amarillo/tinta. El color no es la única diferencia entre disciplinas: hay nombre, folio y forma.

### Contraste de texto · luminancia sRGB

| Texto | fondo | superficie | elevada | menta | coral | amarillo |
| --- | --- | --- | --- | --- | --- | --- |
| texto | 12.26:1 | 13.87:1 | 10.53:1 | 10.88:1 | 9.15:1 | 9.94:1 |
| secundario | 7.00:1 | 7.92:1 | 6.01:1 | 6.21:1 | 5.23:1 | 5.68:1 |
| enlace | 6.80:1 | 7.69:1 | 5.84:1 | 6.03:1 | 5.08:1 | 5.51:1 |
| enlacePresionado | 9.90:1 | 11.20:1 | 8.51:1 | 8.79:1 | 7.39:1 | 8.03:1 |
| exito | 6.59:1 | 7.45:1 | 5.66:1 | 5.84:1 | 4.92:1 | 5.34:1 |
| error | 6.71:1 | 7.59:1 | 5.76:1 | 5.95:1 | 5.01:1 | 5.44:1 |
| aviso | 6.60:1 | 7.47:1 | 5.67:1 | 5.86:1 | 4.93:1 | 5.35:1 |

`sobrePrimario` / `primario`: **7.62:1**; `sobrePrimario` / `primarioPresionado`: **10.51:1**; `sobrePrimario` / `placaMarca`: **15.72:1**; `sobrePrimario` / `exito`: **7.78:1**; `sobrePrimario` / `enlace`: **8.04:1**. Mínimo de los 47 pares admitidos: **4,92:1**. Bordes de control sobre fondos claros ≥**3,01:1**. Los colores internos de los originales y referencias no son pares de texto de interfaz. No reducir opacidad del texto deshabilitado.

### Tipografía

`--fuente-titulo`: `"Space Grotesk", system-ui, sans-serif`, archivo variable local con licencia OFL. Títulos, categorías y acciones usan 700. [Fuente y licencia](docs/diseno/fuentes/PROCEDENCIA.md).

`--fuente`: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` para lectura. `--fuente-dato`: `ui-monospace, Consolas, monospace` para marcas de tiempo e índices.

| Tokens tamaño / interlineado | Valor / peso | Uso |
| --- | --- | --- |
| `--t-display` / `--l-display` | 44 / 44 / 700 | Splash |
| `--t-titulo` / `--l-titulo` | 32 / 34 / 700 | Título de pantalla |
| `--t-hora` / `--l-hora` | 22 / 28 / 700 | Dato horario destacado |
| `--t-subtitulo` / `--l-subtitulo` | 18 / 24 / 700 | Título de componente |
| `--t-cuerpo` / `--l-cuerpo` | 16 / 24 / 400 | Párrafo y campo |
| `--t-nota` / `--l-nota` | 14 / 20 / 400 | Ayudas; controles 700 |
| `--t-etiqueta` / `--l-etiqueta` | 12 / 18 / 700 | Etiquetas |

Escalas contextuales del mismo sistema: introducción de pantalla 40/39, Mi ruta 36/36, categoría 24/28, título de clip 17/22, marca de tiempo 13/18 y datos técnicos 11/18. A ancho de ventana ≤640: pantalla 30/34, categoría 23/28, clip 16/21 y splash 40/40. El cuerpo no baja de 16. Las mayúsculas se limitan a titulares breves y marcadores; no párrafos. No usar la metáfora audiovisual como único nombre de una función.

### Espacio, forma y toque

| Token | Valor | Uso |
| --- | --- | --- |
| `--s1` a `--s7` | 4, 8, 12, 16, 24, 32, 48 | Escala de espacio |
| `--r-control` | 12 | Campo y control base; botones visibles como pastilla |
| `--r-tarjeta` | 0 | Ficha base, sin imponer esquinas uniformes |
| `--r-hoja` | 28 | Marco de maqueta |
| `--r-pastilla` | 999 | Etiquetas y acciones |
| `--toque` | 44 | Ancho y alto mínimos |
| `--alto-boton` | 48 | Acción principal |
| `--alto-nav` | 68 | Base de navegación; variante visual compacta 60 |
| `--nooby-splash` | 240 | Imagen final del portal; 220 en maqueta estrecha |
| `--sombra-hoja` | `5px 5px 0 var(--texto)` | Capa sin desenfoque |

Pantalla: margen 16 y 12 en ventana estrecha; separación de piezas 16; contornos 1 o 2; foco 3 y separación 4. Portal con disco de 242 y aro de 266; se reducen a 218 y 242 en ventana estrecha. Marco de hasta 360 de ancho. Los textos no se rotan: solo marcadores decorativos pueden inclinarse.

Formas de disciplina: Diseño con radio superior derecho 64; Programación con margen izquierdo 5; Videojuegos con borde 2 y capa desplazada 4. Clips de agenda con perforación lateral decorativa, radios alternados y marcas de tiempo fuera del bloque. Ninguna perforación recorta contenido o zona táctil.

### Movimiento y repetición

`--duracion-nooby:1250ms`, `--escala-inicial:.12`, `--escala-rebote:1.06`, `--movimiento-entrada:16px`, `--duracion-micro:160ms`.

Animación `aparicion-nooby`, origen 50%/50%, una iteración: al 0%, opacidad 0, escala uniforme 0,12 y traslación 16; al 18%, visible; al 72%, escala 1,06 y traslación 0; al 100%, escala 1 y opacidad 1. Curva `cubic-bezier(.16,1,.3,1)`. El aro aparece a la vez, sin destellos. Los píxeles originales no se modifican; los dos ejes siempre tienen la misma escala.

El botón «Repetir entrada» reinicia esa animación en el portal indicado. El script local solo retira y vuelve a añadir la clase CSS; no envía ni guarda datos. Con movimiento reducido: animación desactivada, opacidad 1 y transformación none. También se desactivan desplazamientos de hover. El splash no debe retrasar el acceso para terminar el movimiento.

## 3. Componentes

Los botones de consulta son estáticos en el HTML. Los controles de repetición de entrada y selección de Mi ruta sí funcionan como demostración local. No hay autenticación, servidor ni persistencia. Propiedades previstas para Avance 3:

| Componente | Propiedades | Estados y accesibilidad |
| --- | --- | --- |
| PlacaMarca | imagen, alternativa | Fondo oscuro, logo original completo y nombre accesible |
| PortalNooby | imagen, reproducir, movimientoReducido | Espera inicial, aparición y reposo; origen central, escala uniforme y alternativa fija; botón con nombre visible |
| Boton | texto, variante, acción, deshabilitado, cargando | Principal cobalto/blanco, secundario claro/tinta y enlace subrayado. Normal, foco, hover, presionado, no disponible y Entrando. Alto ≥44, principal 48 |
| CampoTexto | id, etiqueta, valor, ayuda, error, opcional | Etiqueta visible, ayuda y error asociados, aria-invalid y teléfono opcional |
| Encabezado | título, acciónSecundaria | Space Grotesk y acción ≥44; Agenda abre Mi ruta; Perfil en Más |
| Navegacion | activo, destinos | Agenda, Retos, Mapa, Más; texto+icono, activo amarillo/tinta y subrayado; estado actual accesible |
| ClipAgenda | id, fecha, inicio, fin, título, lugar, estado, guardada | Marca temporal fuera del clip, indicador Ahora/Después/Finalizada, nombre de actividad y acciones Guardar/Ver mapa separadas |
| PiezaReto | categoría, título, resumen, estadoContenido, variante | Diseño orgánica/cobalto/trazo; Programación menta/margen/código; Videojuegos amarillo/píxel/mando. Folio decorativo y nombre textual; mismos datos y acciones; sin entregas |
| TarjetaAnuncio | título, texto, horaPublicacion, imagenOpcional, urgencia (normal/urgente) | Normal: etiqueta Aviso, título, hora y texto sobre superficie. Urgente: etiqueta ! Urgente y banda lateral coral. Horas de muestra identificadas; hasta una imagen con alternativa, sin video. Mismos anuncios para todas las cuentas (D11, D12) |
| TarjetaAliado | tipo (auspiciante/mentor), nombre, descripcion, especialidad, logoOpcional | Auspiciante: tipo, logo o recuadro de muestra, nombre y descripción. Mentor: tipo, nombre y especialidad. Datos rotulados como muestra hasta recibir los oficiales; sin niveles ni contacto personal no autorizados (D9, D10, A7, A8) |
| PuntoMapa | número, nombre, descripción, seleccionado | Leyenda textual, control 44 × 44 y sin rastreo |
| EstadoPantalla | tipo, mensaje, acción | Carga, vacío o error con texto y siguiente paso; no prometer modo sin conexión |
| SelectorRuta | actividad, inicio, fin, guardada | Clip seleccionable y casilla nativa de 44, estado Añadir/Guardado, Tab y Espacio; selección privada al implementar |
| AvisoCruce | actividades, intervalo, estadoComprobación | Cruce, Sin cruces u Horario incompleto; identifica horas y opciones, sin eliminar elecciones ni depender del color |

Las ondas de audio, trazos y mandos son decoración, no audio real, datos ni controles. El HTML no simula una reserva exitosa. La demo de Mi ruta compara dos intervalos conocidos de muestra mediante CSS; la lógica general E1–E6, fechas faltantes, retiradas y persistencia siguen siendo contrato propuesto para Avance 3.

## 4. Pantallas

| Sección | Composición |
| --- | --- |
| Splash | PlacaMarca, PortalNooby central, marcador Modo Crear, titular y estado de apertura; repetición disponible en el board |
| Registro / acceso | PlacaMarca, Google, CampoTexto, teléfono opcional y privacidad; métodos alternativos pendientes |
| Agenda | Encabezado con Mi ruta, titular expresivo, regla temporal, ClipAgenda por hora y Navegacion |
| Retos | Encabezado, titular, tres variantes PiezaReto y aclaración de categorías provisionales; Navegacion con Retos activo |
| Mapa | Plano validado, PuntoMapa y leyenda, Navegacion; no inventar sedes operativas |
| Auspiciantes y mentores | Secciones con TarjetaAliado, fichas de jueces si las entrega organización; Más activo |
| Anuncios | TarjetaAnuncio o EstadoPantalla; Más activo |
| Perfil | Datos propios, privacidad y cierre de sesión propuesto, teléfono opcional; sin QR confirmado; Más activo |

Mi ruta es una subvista de Agenda, no una novena sección principal: titular, marcas de tiempo, SelectorRuta y AvisoCruce, con estados vacío, horario incompleto y actividad retirada. No reserva, no acredita asistencia ni rastrea ubicación.

## 5. Logo y Nooby

Usar los [originales](docs/diseno/marca/ORIGINALES.md) sin editar sus archivos. No recolor, filtros, deformación, recorte, redibujo ni nuevas poses. Logo de al menos 144 de ancho sobre placa oscura, protección 16. Nooby mínimo 96 en reposo; portal 240 y 220 en maqueta estrecha, siempre completo. La escala pequeña solo es una fase transitoria de entrada solicitada, no el tamaño de lectura final.

Fondos de Nooby permitidos: `fondo`, `superficie` o `placaMarca`, siempre lisos. En la apertura, el disco opaco `placaMarca` sostiene la imagen y los acentos del portal quedan alrededor. No usar fotos, tramas o ilustraciones como fondo del personaje ni superponer texto sobre él.

La nueva instrucción autoriza su aparición y crecimiento: escala uniforme de la imagen completa, origen central y reposo final. No se rota ni altera la proporción del personaje. La geometría del portal se dibuja detrás, como recurso independiente. Mantener movimiento reducido y no condicionar la consulta a la animación.

## 6. Voz y textos

Expresiva, experimental e intencional. Tuteo y verbos de creación, con funciones nombradas claramente.

| Caso | Ejemplo |
| --- | --- |
| Entrada | «Tu próxima idea está por salir.» |
| Agenda | «Elige los momentos que quieres vivir.» |
| Vacío | «Tu secuencia empieza con una actividad. Búscala en Agenda.» |
| Error | «No pudimos cargar la agenda. Reintenta cuando tengas conexión.» |
| Cruce | «Estas actividades se superponen de 10:30 a 11:00. Puedes mantener ambas.» |
| Guardado | «Guardado en Mi ruta. Esto no reserva cupo.» |
| Dato pendiente | «Categorías de la edición anterior, por confirmar.» |

## 7. Accesibilidad

47 pares admitidos de texto ≥4,92:1, bordes ≥3,01:1, controles ≥44 × 44. Foco visible, enlaces subrayados, etiquetas asociadas y estados textuales. Los tres retos se identifican por nombre, folio y forma; no solo por color. Movimiento de entrada único, sin destellos, repetible por acción y desactivado con movimiento reducido. Textos de lectura sin inclinación. La ampliación, lector de pantalla y dispositivos físicos de la aplicación se validarán en Avance 3; [verificación del HTML](docs/diseno/VERIFICACION.md).

## 8. Sí y no

| Sí | No |
| --- | --- |
| Distintas composiciones para consulta, creación y selección | Repetir una misma tarjeta genérica en todas las secciones |
| Nooby aparece del centro con escala uniforme | Estirar, redibujar o cambiar rasgos del original |
| Entrada de 1250 ms y repetición opcional | Bucle obligatorio o esperar para consultar |
| Clips, trazos y formas como lenguaje visual | Gráficos decorativos que parezcan datos o controles |
| Metáforas junto a nombres claros | Ocultar Agenda o Mapa detrás de nombres ambiguos |
| Mi ruta como propuesta E, decisiones del cliente como D | Atribuir al cliente funciones que no confirmó |

## 9. Decisiones pendientes

- Cliente/docente: alcance de Mi ruta E1–E6, horarios oficiales de fin, persistencia privada, cambios y retiradas.
- Organización: fechas, cronograma, plano y sedes, aforo, conectividad y contenidos finales.
- Privacidad: finalidad, retención y eliminación de preferencias guardadas, además de los datos ya identificados en el PRD.
