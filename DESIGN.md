# DESIGN.md · Interact2Hack · Modo Crear sobre Señal Neón

Nayeli Amores y Nahim Escudero · Proyecto final · 15 de diciembre de 2026.

Léelo antes de crear o cambiar una pantalla.

- **Producto:** [PRD](docs/prd/interact2hack.md). Las pantallas, campos y reglas deben coincidir.
- **Valores:** [`src/tema/tokens.ts`](src/tema/tokens.ts) es la fuente de verdad.
- **Vista:** [brief y brand board](docs/diseno/brief-y-brand-board.html), en un solo archivo. Se genera desde esos mismos tokens con `npm run brand-board`.
- **Si algo no está aquí:** usa el componente más cercano y anótalo en «Pendientes».

## Qué cambió en el proyecto final

- Brief y brand board en un solo archivo.
- El error de carga nombra la sección: «No pudimos cargar los anuncios…».
- Dos valores fijos pasaron a tokens (`Marca`, `CampoTexto`). El hook `revisar-tokens` vigila que no vuelvan.

## Qué cambió en el Avance 3

- Vuelve la paleta original del brand board oficial «Señal Neón».
- Vuelven sus fuentes: Big Shoulders Display y Sora.
- Vuelven las esquinas rectas.
- Se mantiene el concepto «Modo Crear»: clips, línea de tiempo, código y juego.
- El logo ya no necesita placa: la app es negra.

Motivo: la retroalimentación del Avance 2 pidió acercar la paleta a la marca sin perder el concepto.

## 1. Principios

1. **El negro manda.** Toda pantalla parte de `fondo`.
2. **Una señal morada por vista.** Un solo bloque morado sólido: la acción principal o el dato clave.
3. **El lima es escaso.** Marca lo activo: «Ahora», la pestaña actual, una confirmación.
4. **Mesa de edición.** La agenda es una secuencia de clips. Cada disciplina tiene su forma.
5. **Se entiende sin color.** Todo estado lleva palabras y, si ayuda, un símbolo.
6. **Honesto.** Un dato sin confirmar dice «Muestra» o «Por confirmar».

## 2. Tokens

### Color

| Token | Valor | Uso | Origen |
| --- | --- | --- | --- |
| `fondo` | `#050307` | Fondo de todo | Oficial |
| `tinta` | `#0B0612` | Texto sobre morado y lima | Oficial |
| `texto` | `#FFFFFF` | Texto principal | Oficial |
| `textoSuave` | blanco 64 % | Texto secundario | Oficial |
| `morado` | `#A46CFB` | Marca, acción, enlaces | Oficial |
| `moradoProfundo` | `#5B2BB5` | Bloques puntuales. Nunca como texto | Oficial |
| `lima` | `#5CF000` | «Ahora», activo, éxito | Oficial |
| `borde` | blanco 14 % | Separadores decorativos | Oficial |
| `moradoVelo` | morado 8 % | Fondo de fila | Oficial |
| `error` | `#FF6B6B` | Error explicado | Oficial |
| `aviso` | `#FFC857` | Aviso, urgente, pendiente | Oficial |
| `superficie` | `#17111F` | Tarjetas, campos, barra | Equipo |
| `elevada` | `#241A30` | Selección y agrupación | Equipo |
| `bordeControl` | `#82758E` | Borde de campos y controles | Equipo |
| `moradoPresionado` | `#B98DFF` | Acción presionada | Equipo |

Reglas:

- Sobre morado o lima, texto `tinta`. Nunca blanco.
- El lima no se usa como fondo grande.
- No hay modo claro.

### Contraste

| Texto | fondo | superficie | elevada |
| --- | --- | --- | --- |
| texto | 20,5:1 | 18,5:1 | 16,6:1 |
| textoSuave | 8,3:1 | 8,0:1 | 7,5:1 |
| morado | 6,0:1 | 5,4:1 | no se usa |
| lima | 13,6:1 | 12,3:1 | 11,0:1 |
| error | 7,4:1 | 6,7:1 | no se usa |
| aviso | 13,4:1 | 12,0:1 | 10,8:1 |

`tinta` sobre `morado` 5,8:1 · sobre `lima` 13,3:1. `texto` sobre `moradoProfundo` 8,5:1. `bordeControl` ≥ 3,9:1. Se comprueba con `npm test`.

### Texto

| Variante | Fuente | Tamaño / línea | Uso |
| --- | --- | --- | --- |
| `granTitulo` | Big Shoulders 900, mayúsculas | 40 / 42 | Título de pantalla |
| `titulo` | Big Shoulders 900, mayúsculas | 30 / 32 | Sección |
| `hora` | Big Shoulders 900 | 28 / 30 | Hora de un clip |
| `pieza` | Big Shoulders 700, mayúsculas | 24 / 28 | Nombre de reto o ficha |
| `destacado` | Sora 600 | 17 / 23 | Título de actividad |
| `cuerpo` | Sora 400 | 16 / 24 | Lectura y campos |
| `nota` | Sora 400 | 13 / 19 | Lugar y ayudas |
| `etiqueta` | Sora 600, mayúsculas | 12 / 16 | Estados y categorías |
| `boton` | Sora 600 | 15 / 20 | Acciones y pestañas |

- Big Shoulders nunca baja de 24. Crece como máximo 1,3×.
- Sora sigue el tamaño de texto del sistema.
- Ningún texto de interfaz baja de 12.
- Cambios del equipo frente a la escala oficial: cuerpo 16 en vez de 15, nota 13 en vez de 12, etiqueta 12 en vez de 11.

### Espacio, forma y toque

- Espacio: `xs` 4 · `s` 8 · `m` 12 · `l` 16 · `xl` 24 · `xxl` 32 · `xxxl` 48.
- Margen de pantalla: 16.
- Radio: 0. Solo son redondos los números, indicadores y el portal de Nooby.
- Toque mínimo: 48. Botón: 52. Barra de pestañas: 68.
- Sin sombras. La profundidad viene del velo morado.

### Movimiento

| Token | Valor |
| --- | --- |
| Entrada de Nooby | 1250 ms; escala 0,12 → 1,06 → 1; sube 16 |
| Entrada de contenido | 800 ms, escalonado 110 ms |
| Respuesta al toque | 200 ms |
| Curva | `cubic-bezier(.16,1,.3,1)` |

- App: `react-native-reanimated`. Brand board: anime.js incrustado.
- Con «reducir movimiento», todo aparece quieto y completo.
- Ninguna animación retrasa el acceso. El splash se puede saltar con un toque.
- Sin destellos ni bucles.

## 3. Componentes

Viven en `src/components/`. Props en español. Solo usan tokens.

| Componente | Props principales | Estados y reglas |
| --- | --- | --- |
| `Texto` | `variante`, `color` | Aplica la escala |
| `Boton` | `texto`, `alPresionar`, `variante`, `deshabilitado`, `cargando` | Principal morado/tinta; secundario con borde; texto subrayado; peligro con borde `error` |
| `CampoTexto` | `etiqueta`, `valor`, `alCambiar`, `error`, `ayuda` | Etiqueta visible; error con «✕» |
| `Pantalla` | `titulo`, `sobretitulo`, `volver` | Área segura, margen 16, desplazamiento |
| `BarraPestanas` | del navegador | Agenda, Retos, Mapa, Aliados, Más, cada una con su ícono (`Icono`: trazo de 2, puntas rectas, 24 × 24). Activa: cuadro lima, ícono y texto lima |
| `Icono` | nombre | Íconos propios en SVG: agenda (calendario con anillas y el día marcado), retos (pieza de juego), mapa (pin sobre plano), aliados (dos personas), mas (cuatro cuadros). Color por token |
| `FichaAliado` | aliado | Tarjeta con bloque de iniciales, tipo, nombre, especialidad u organización. Abre el detalle |
| `FotoAliado` | aliado, grande | Foto (mentor, juez) o logo (auspiciante) en cuadro recto de 72 (160 en el detalle), borde lima en mentores y morado en los demás. Si no hay imagen o no carga, `Iniciales` |
| `MapaCampus` | sedes | Mapa 3D del campus (MapLibre + OpenStreetMap) en WebView o iframe. Colores de los tokens. Controles «Centrar campus» y «Vista 2D/3D». Sedes como bloques numerados (lima la elegida). Con «Cómo llegar», tu punto lima y la ruta a pie en lima con borde de fondo |
| `ClipAgenda` | `actividad`, `estado`, `alVerMapa`, `guardada`, `alAlternarRuta`, `cruces`, `horarioIncompleto` | Hora fuera del clip; «● Ahora», «Después», «Finalizada», «Sin hora de fin». Guardada: «✓ En mi ruta». Cruce: «! Cruce de horario» con banda `aviso` |
| `MiRuta` | `guardadas`, `actividades`, `sedes`, `alQuitar`, `alVerMapa` | Clips por día y «Actividad retirada». La Agenda pone el aviso fijo y el estado vacío |
| `PiezaReto` | `reto`, `alAbrir` | Diseño: banda lateral y diagonal. Programación: margen y `</>`. Videojuegos: borde doble y píxeles |
| `TarjetaAnuncio` | `anuncio` | Urgente: «! Urgente» y banda `aviso`. Texto y una imagen como máximo |
| `TarjetaAliado` | `aliado` | Auspiciante, mentor o juez. Contacto solo si está autorizado |
| `PuntoMapa` | `numero`, `seleccionado`, `alPresionar` | Zona de 48; leyenda textual |
| `PortalNooby` | `repetible` | Original completo, escala uniforme |
| `EstadoPantalla` | `tipo`, `mensaje`, `accion` | `cargando`, `vacio`, `error` |
| `Etiqueta` | `texto`, `tono` | Muestra, por confirmar, urgente, ahora |

## 4. Pantallas

| Pantalla | Contenido y campos |
| --- | --- |
| Splash | Logo, Nooby y «Tu próxima idea está por salir». Toque para saltar |
| Ingresar | Correo, contraseña, «Entrar», «Crear cuenta», «Olvidé mi contraseña», Google (pendiente), privacidad |
| Crear cuenta | Nombre, correo, teléfono (opcional), contraseña, «Crear cuenta», privacidad |
| Privacidad | Borrador de política. Se abre sin sesión |
| Agenda (pestaña) | Selector «Toda la agenda» / «Mi ruta», selector de día, clips por hora, «Guardar en mi ruta», «Ver en el mapa» |
| Mi ruta (subvista de Agenda) | Aviso «Guardar no reserva», guardadas por día, cruces, horario incompleto, retiradas, «Volver a la agenda» |
| Retos (pestaña) | Piezas por categoría, aviso de categorías provisionales |
| Detalle de reto | Categoría, título, resumen, detalle, novedades |
| Mapa (pestaña) | Campus USFQ en 3D, controles «Centrar campus» y «Vista 2D/3D», lista de sedes («Ubicación en el mapa por marcar»). Aviso «no es un plano oficial del evento» |
| Aliados (pestaña) | Selector Mentores · Jueces · Auspiciantes, con su cantidad. Fichas con foto o logo de vista previa; cada una abre su detalle |
| Más (pestaña) | Anuncios, Perfil, Privacidad, Administrar (solo admin), «Cerrar sesión» |
| Anuncios | Lista, urgentes primero |
| Detalle de ficha | Iniciales, tipo, nombre, especialidad u organización, descripción, sitio web, contacto autorizado |
| Perfil | Nombre y teléfono editables; correo de solo lectura |
| Administrar | Total de cuentas; accesos a Agenda, Retos, Sedes, Anuncios y Fichas |
| Editor | Lista, crear, editar, borrar con confirmación |

«Mi ruta» es propuesta del equipo. No es una pestaña: vive dentro de Agenda.

**Las 8 secciones y cómo se llega a cada una:** Agenda, Retos, Mapa y Aliados (mentores, jueces y auspiciantes) están en la barra; Mi ruta, dentro de Agenda; Anuncios, Perfil y Privacidad, en «Más». Administrar es extra y solo lo ve el administrador.

**Estados de cada pantalla con datos** (componentes `Lista` y `EstadoPantalla`): cargando con indicador y «Cargando…»; vacío con Nooby y el texto de la sección; error con el nombre de la sección y «Reintentar». Capturas en [`docs/capturas/`](docs/capturas/): 19, 20 y 21.

## 5. Logo y Nooby

- Usa los [originales](docs/diseno/marca/ORIGINALES.md). No los recolorees, deformes, recortes ni redibujes.
- Logo: `logo-i2h-v2.png` sobre `fondo`. Mínimo 96 de ancho. Margen libre igual a la altura del «2».
- Nooby: `nooby.png` completo. Mínimo 96 en reposo; 240 en el splash.
- Fondos de Nooby: `fondo` o `superficie`. Sin texto encima.
- Nooby aparece en splash y estados vacíos.

## 6. Voz

Tuteo, frases cortas, verbo primero.

| Caso | Texto |
| --- | --- |
| Entrada | «Tu próxima idea está por salir.» |
| Vacío | «Todavía no hay anuncios.» |
| Error | «No pudimos cargar la agenda. Revisa tu conexión y reintenta.» (cambia el nombre según la sección) |
| Pendiente | «Categorías de la edición anterior, por confirmar.» |
| Cruce | «Cruce de horario con «Taller», de 10:30 a 11:00. Puedes mantener ambas.» |
| Límite | «Guardar no reserva cupo, no inscribe y no acredita asistencia.» |

## 7. Accesibilidad

- Texto ≥ 4,5:1. Bordes de control ≥ 3:1.
- Controles de 48 o más, con rol y etiqueta.
- Estados con palabras, no solo color.

## 8. Sí y no

| Sí | No |
| --- | --- |
| Un bloque morado por vista | Dos acciones moradas compitiendo |
| Lima para «Ahora» y activo | Lima como fondo de pantalla |
| Esquinas rectas | Tarjetas redondeadas |
| Clips y formas con función | Decoración que parezca un dato o un control |
| Rotular las muestras | Presentar horarios inventados como oficiales |

## 9. Pendientes

- Plano oficial y posiciones de las sedes.
- Fichas, logos y fotos oficiales.
- Ícono de la app «I2H» en 1024 × 1024.
- Registrar la confirmación del docente sobre Mi ruta.
- Botón de Google: hoy deshabilitado con «Pendiente» (PRD A13).
