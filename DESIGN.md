# Sistema visual · Interact2Hack

Avance 2 · Nayeli Amores y Nahim Escudero · 27 de noviembre de 2026.

**Versión 02 revisada y aceptada en esta conversación, incluido el ajuste final de categorías provisionales.** [Brand board](docs/diseno/brand-board.html) · [Brief y referencias](docs/diseno/BRIEF.md) · [PRD](docs/prd/interact2hack.md). No hay implementación de la app en este avance. Los tokens CSS del HTML y las tablas de este documento describen el mismo sistema.

## 1. Principios

1. **Orientar primero:** agenda, retos y mapa tienen acceso directo. Cada actividad muestra hora y lugar; no prometer ubicaciones sin validar el plano.
2. **Una acción visible:** lima para la acción principal; violeta para enlace y navegación activa. La selección incluye icono, texto, subrayado y una superficie elevada.
3. **Carácter con lectura clara:** títulos condensados expresivos, cuerpo de 16 y superficies opacas detrás del texto. Línea de tiempo, cabeceras gráficas y profundidad por capas; los adornos quedan separados de los datos.
4. **Nooby recibe:** aparece en el splash y puede acompañar vacíos. No tapa listas, controles ni datos.
5. **Decir lo que se sabe:** estados con texto; datos ficticios rotulados como muestra. Una falla de red no implica disponibilidad sin conexión.

## 2. Tokens

Nombres idénticos a las variables CSS del HTML. Valores de dimensión en px en el board y unidades lógicas equivalentes al implementar. No añadir valores visuales nuevos sin actualizar ambos documentos y obtener revisión del equipo.

### Color

| Token CSS | Valor | Uso |
| --- | --- | --- |
| `--fondo` | `#050307` | Fondo general y splash |
| `--superficie` | `#17111F` | Tarjeta, campo y navegación |
| `--elevada` | `#241A30` | Selección, hover y estados agrupados |
| `--tinta` | `#0B0612` | Texto sobre acciones de color |
| `--texto` | `#FFFFFF` | Texto principal sobre fondos oscuros |
| `--secundario` | `#C8BED4` | Texto de apoyo y placeholder |
| `--primario` | `#5CF000` | Acción principal; no convertirlo en texto sobre blanco |
| `--primarioPresionado` | `#4BC400` | Acción principal presionada |
| `--enlace` | `#A46CFB` | Enlace subrayado y trazos decorativos |
| `--enlacePresionado` | `#B98DFF` | Enlace presionado / hover y navegación activa |
| `--borde` | `#82758E` | Borde de campos y separadores; no usar como texto |
| `--exito` | `#85E0AE` | Texto de confirmación + «Confirmado» |
| `--error` | `#FFAAA5` | Texto de error + descripción |
| `--aviso` | `#FFD083` | Avisos y contenido por confirmar |

No usar blanco sobre lima o violeta. Sobre ambas acciones usar `tinta`. No reducir opacidad de texto, ni siquiera en controles deshabilitados. No colocar texto sobre imágenes. El contorno de foco usa `enlacePresionado`, 3 de grosor y separación 4.

### Contraste de texto (WCAG, luminancia relativa sRGB)

| Texto | fondo | superficie | elevada |
| --- | --- | --- | --- |
| texto | 20,54:1 | 18,48:1 | 16,59:1 |
| secundario | 11,51:1 | 10,36:1 | 9,30:1 |
| enlace | 5,98:1 | 5,38:1 | 4,83:1 |
| enlacePresionado | 8,13:1 | 7,32:1 | 6,57:1 |
| exito | 12,98:1 | 11,68:1 | 10,49:1 |
| error | 11,29:1 | 10,16:1 | 9,12:1 |
| aviso | 14,28:1 | 12,85:1 | 11,54:1 |

`tinta` sobre `primario`: **13,27:1**; sobre `primarioPresionado`: **8,77:1**; sobre `enlace`: **5,83:1**; sobre `enlacePresionado`: **7,93:1**. Bordes sobre superficies oscuras: al menos 3:1. Los originales de marca se conservan intactos; sus colores internos no se usan como texto de interfaz y el nombre del evento también tiene alternativa textual.

### Tipografía

`--fuente-titulo`: `"Big Shoulders Display", "Arial Narrow", sans-serif`. Se usan los WOFF2 originales 700 y 900 extraídos del HTML entregado, con rutas relativas y licencia OFL incluida en [fuentes/](docs/diseno/fuentes/PROCEDENCIA.md). Títulos y navegación adquieren el carácter de la identidad del evento; no se descarga nada al abrir el board.

`--fuente`: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` para párrafos, horas, campos, botones de acción y ayudas. Sora permanece como referencia del material; no se añade otra familia a esta propuesta.

| Tamaño / interlineado / peso | Token tamaño / interlineado | Uso |
| --- | --- | --- |
| 40 / 44 / 900 | `--t-display` / `--l-display` | Portada y titular de splash; Big Shoulders Display |
| 32 / 36 / 900 | `--t-titulo` / `--l-titulo` | Título de pantalla; Big Shoulders Display |
| 22 / 28 / 700 | `--t-hora` / `--l-hora` | Hora; cifras tabulares |
| 18 / 24 / 700 | `--t-subtitulo` / `--l-subtitulo` | Actividad y sección; fuente del sistema |
| 24 / 28 / 700 | `--t-tarjeta` / `--l-tarjeta` | Título de reto; Big Shoulders Display |
| 18 / 24 / 700 | `--t-nav` / `--l-nav` | Navegación; Big Shoulders Display |
| 16 / 24 / 400 | `--t-cuerpo` / `--l-cuerpo` | Cuerpo y campos |
| 14 / 20 / 400 | `--t-nota` / `--l-nota` | Metadatos y ayudas |
| 12 / 18 / 700 | `--t-etiqueta` / `--l-etiqueta` | Rótulos de estado |

Pesos `--p-normal:400`, `--p-fuerte:700`, `--p-display:900` y `--p-titulo:900`. Horas de muestra en formato 24 h, sin convertirlas en cronograma oficial. Ampliar texto sin recortarlo.

### Espacio, forma y toque

| Tokens | Valores | Uso |
| --- | --- | --- |
| `--s1` a `--s7` | 4, 8, 12, 16, 24, 32, 48 | Escala de espacio |
| `--r-control`, `--r-tarjeta`, `--r-pastilla` | 8, 16, 999 | Campos/botones, tarjetas y etiquetas |
| `--toque` | 44 | Ancho y alto mínimos de todo control |
| `--alto-boton` | 48 | Botón principal |

Pantalla móvil: margen 16 (`s4`), tarjeta: relleno 16, separación de tarjetas 12 (`s3`), secciones 24 (`s5`). Contornos 1; foco 3 y separación 4. Profundidad mediante capas sólidas; no filtros ni animación obligatoria. Un degradado radial entre `elevada` y `fondo` se permite solo en el escenario decorativo de Nooby, separado de los textos. Los originales no reciben filtros, sombras ni efectos.

| Token visual | Valor | Uso |
| --- | --- | --- |
| `--alto-arte` | 88 | Cabecera gráfica de tarjeta de reto |
| `--alto-nav` | 68 | Botón de navegación con icono y texto |
| `--nooby-splash` | 240 | Alto de la imagen original en splash |
| `--sombra-capa` | `4px 4px 0 var(--elevada)` | Capa sólida de actividad actual |
| `--sombra-marco` | `8px 8px 0 var(--superficie)` | Profundidad exterior del marco de maqueta |

Las cabeceras gráficas usan círculos, cuadrados, signos de código y un mando de videojuegos como formas decorativas. No reemplazan categoría, título o estado; se excluyen del nombre accesible. Iconos de navegación lineales de 22, trazo 1,7, siempre acompañados de texto. El marco de maqueta mide hasta 360 de ancho; a 320 se adapta al espacio disponible. No es un token de producto ni fija una resolución de dispositivo.

## 3. Componentes

El HTML es una demostración estática: los botones de las maquetas no autentican, no navegan ni guardan información. Los únicos enlaces operativos llevan a secciones del board o archivos locales. Las propiedades siguientes son contrato para el Avance 3, no código construido.

| Componente | Propiedades previstas | Estados y reglas |
| --- | --- | --- |
| Boton | texto, variante (principal/secundario/texto), deshabilitado, cargando, acción | Normal, foco, hover, presionado, deshabilitado con texto «No disponible», carga «Entrando…». Principal lima/tinta; secundario superficie/texto con borde. Alto 48; foco visible, nombre accesible; no opacidad reducida |
| CampoTexto | id, etiqueta, valor, ayuda, error, opcional | Etiqueta visible asociada; mínimo 44; normal, foco, completado, error con «Error: …». `aria-invalid` y descripción asociada. Teléfono indica «opcional» |
| Encabezado | título, accesoPerfil | Título 32/36 en Big Shoulders Display; acceso Perfil de mínimo 44 × 44 con texto. No perfil ajeno |
| Navegacion | destinoActivo, destinos | Agenda, Retos, Mapa, Más. Activa: violeta claro `enlacePresionado`, superficie `elevada`, peso 700 y subrayado; icono lineal de 22 y etiqueta 18/24. Estado actual accesible. Más agrupa Anuncios, Auspiciantes y mentores, Perfil. Cada destino mínimo 44 × 44; rutas concretas se construyen en Avance 3 |
| TarjetaActividad | hora, título, lugar, estado, acciónMapa | Muestra textual «Ahora», «Después» o «Finalizada». Línea de tiempo vertical con punto y hora 22 tabular; actividad actual en superficie con borde violeta y lateral lima; siguientes actividades como filas abiertas con separadores. Título 18; botón «Ver en mapa» mínimo 44. Estado temporal solo con horario oficial; en maqueta es muestra |
| TarjetaReto | categoría, título, resumenGeneral, estadoContenido, acciónDetalle | Cabecera gráfica de 88 con número decorativo y formas geométricas; título condensado 24/28 y acción con flecha + texto. «Información general» o «Actualización pendiente». No impone hora de revelación, reglas completas ni fecha de entrega. «Ver información» muestra detalle general en la futura app |
| TarjetaAnuncio | título, texto, fechaHora, imagenOpcional | Aviso operativo general; hasta una imagen con alternativa. Si urgente, texto «Urgente» además de color; sin interrupción publicitaria |
| TarjetaAliado | tipo, nombre, descripción/especialidad, logoOpcional, enlaceAutorizado | Auspiciante o mentor identificado por texto. Igual jerarquía hasta confirmar niveles. No publicar contacto personal sin autorización |
| PuntoMapa | número, nombre, descripción, seleccionado | Área 44 × 44 aunque marcador menor; leyenda textual equivalente. No ubicación en vivo. Solo puntos corroborados |
| EstadoPantalla | tipo (cargando/vacío/error), mensaje, acción | «Cargando agenda…»; «Todavía no hay anuncios»; «No pudimos cargar la agenda. Reintenta cuando tengas conexión». Carga anunciada sin repetición y error con acción Reintentar; no comunicar estado solo por color |

No usar toda la tarjeta como botón si tiene acciones internas. Controles de demostración identificados como tales; no simular operaciones exitosas.

## 4. Pantallas

| Sección | Composición prevista |
| --- | --- |
| Splash | Logo original plano + Nooby original completo en escenario con órbitas CSS decorativas + titular condensado 40/44, nombre accesible y estado «Abriendo la guía…». Breve al implementar; sin botón obligatorio de continuación |
| Registro / acceso | Logo, Boton «Continuar con Google», CampoTexto de nombre/correo según datos faltantes, teléfono opcional y enlace a privacidad; estados de carga/error. Método alternativo pendiente |
| Agenda | Encabezado tipográfico, bloque introductorio en superficie elevada, aviso de datos si aplica, línea de tiempo con TarjetaActividad y Navegacion con iconos. Orden cronológico propuesto; fechas y horas oficiales pendientes |
| Retos | Encabezado tipográfico, aclaración del alcance general, TarjetaReto con cabecera gráfica numerada, TarjetaAnuncio si existe novedad y Navegacion |
| Mapa | Encabezado, plano validado, PuntoMapa y leyenda textual, Navegacion; sin rastreo personal |
| Auspiciantes y mentores | Encabezado, secciones con TarjetaAliado; fichas de jueces si las suministra organización; Navegacion con Más activo |
| Anuncios | Encabezado, TarjetaAnuncio o EstadoPantalla, Navegacion con Más activo |
| Perfil | Encabezado, datos propios y CampoTexto si se aprueba edición, teléfono opcional, privacidad y Boton «Cerrar sesión» propuesto; Navegacion con Más activo |

Las tres maquetas representan splash y dos pantallas tras iniciar sesión. El board rotula explícitamente datos de muestra; no presupone un acceso invitado.

## 5. Logo y Nooby

- Usar solo los [originales](docs/diseno/marca/ORIGINALES.md), sin recolorear, deformar, recortar, girar, filtrar, redibujar ni crear poses.
- Logo plano: ancho mínimo propuesto 144 y altura automática; área libre de 16 por lado. Preferir fondo `fondo`; se admite `superficie` oscura. No sobre lima, violeta, fotos ni blanco para esta variante.
- Nooby completo: alto mínimo propuesto 96, en splash 240 de alto, ancho automático y margen libre de 16; sobre `fondo` o `superficie`, sin superposición con texto.
- La variante `logo.png` y el ícono `nooby-icon.png` se conservan; no sustituir la mascota completa del splash. La composición institucional permanece intacta si se utiliza.
- Estos tamaños forman parte de la propuesta aceptada para esta entrega; no se atribuyen a una norma oficial de marca.

## 6. Voz y textos

Tuteo, frases breves, verbos específicos y tono útil. Sin exageraciones de marketing ni culpar a la persona.

| Caso | Texto |
| --- | --- |
| Acción | «Ver en mapa», «Continuar con Google», «Reintentar» |
| Vacío | «Todavía no hay anuncios. Aquí verás las novedades de la organización.» |
| Error | «No pudimos cargar la agenda. Reintenta cuando tengas conexión.» |
| Teléfono | «Teléfono (opcional). Puedes continuar sin añadirlo.» |
| Reto | «Información general. Las novedades se publican aquí o en Anuncios.» |
| Datos sin confirmar | «Contenido de muestra. Horarios por confirmar.» |

## 7. Accesibilidad

Contraste de todo texto de interfaz ≥ 4,5:1, incluso notas y controles deshabilitados; borde de control ≥ 3:1. No crear pares fuera de la tabla. Tamaño táctil mínimo 44 × 44, principal 48 de alto. Enlaces subrayados, foco visible y estados con texto. Asociar etiquetas, ayudas y errores a sus campos; imágenes informativas con alternativa. No exigir animación, color o geolocalización para comprender la información. HTML con idioma español, jerarquía de títulos y adaptación a 320 de ancho. Verificación del board documentada en [VERIFICACION.md](docs/diseno/VERIFICACION.md); la app se probará en el Avance 3.

## 8. Sí y no

| Sí | No |
| --- | --- |
| Lima con tinta para acción principal | Blanco sobre lima o violeta |
| Violeta y subrayado para destino activo | Selección señalada solo por color |
| Original de Nooby íntegro en splash | Recortar, generar o recolorear a Nooby |
| Datos de muestra explícitos | Publicar horas ficticias como oficiales |
| Resumen general de retos y novedades | Prometer toda la documentación o recibir soluciones |
| Aviso de error y Reintentar | Prometer funcionamiento sin conexión no acordado |
| Perfil propio privado y teléfono opcional | Perfil público, QR o teléfono obligatorio |

## 9. Decisiones pendientes

- **Revisión visual cerrada:** se recibió el visto bueno a la propuesta 02 y al ajuste de Diseño, Programación y Videojuegos como placeholders en esta conversación, antes del commit del sistema. Esto cubre la propuesta presentada con sus tokens, tipografía, componentes, navegación y reglas de marca; no equivale a validar datos operativos del evento.
- **Organización:** ratificar fechas anunciadas, calendario, plano y nomenclatura de sedes; aforo y conectividad; contenido y responsables nominales.
- **Cliente:** métodos de acceso adicionales, edición de perfil, política y tratamiento de datos; contactos y niveles de aliados.
- **Avance 3:** comprobar estas decisiones en dispositivos, ampliación de texto y lector de pantalla, usando datos oficiales. No añadir épicas ni historias a este avance.
