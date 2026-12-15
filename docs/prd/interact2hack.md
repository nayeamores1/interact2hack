# PRD · Interact2Hack

Proyecto final · 15 de diciembre de 2026 · Nayeli Amores y Nahim Escudero. Cambios por avance en la [sección 12](#12-tabla-de-cambios).

- **Fuente:** [respuestas del cliente](../cliente/respuestas.md).
- **Diseño:** [DESIGN.md](../../DESIGN.md).
- **Preguntas abiertas priorizadas:** [preguntas.md](../preguntas.md).
- **Historias:** [docs/historias](../historias/).
- **Specs:** [docs/specs](../specs/).
- **Verificación:** [docs/verificacion.md](../verificacion.md).

Cómo leerlo: **D** es pedido del cliente. **E** es propuesta del equipo. **S** es supuesto. **A** es punto abierto.

## 1. Resumen

Interact2Hack es la guía móvil del evento. Sirve a quien participa y a quien solo tiene interés. Lo principal es consultar agenda, retos y mapa. También muestra avisos, auspiciantes y mentores. El cliente prefiere pedir una cuenta. Así mide el interés por la app.

## 2. El evento

| Dato | Lo que se sabe | Estado |
| --- | --- | --- |
| Fechas | 19, 20 y 21 de febrero de 2027 | Anunciadas en la presentación oficial. Falta ratificar (P18) |
| Lugar | Campus Cumbayá, USFQ | Anunciado (P18) |
| Sedes | Edificio Miguel de Santiago, Teatro Calderón de la Barca, Edificio Da Vinci, Casa Blanca y Salón Azul (Edificio Darwin) | Ubicadas por el equipo con el plano oficial del campus y OpenStreetMap (14 de diciembre de 2026). Falta que logística confirme cuáles se usan (P07) |
| Horarios y duración | Sin confirmar | A1 |
| Aforo | Se mencionó 300 | No es aforo confirmado (P18) |
| Conectividad | Sin diagnóstico | A2 |

## 3. Usuarios y roles

| Rol | Qué hace | Fuente |
| --- | --- | --- |
| Sin sesión | Ve la entrada, crea cuenta, ingresa y lee la privacidad | P02, P22 |
| Cuenta general | Consulta el contenido y ve su propio perfil | P02, P14, P15 |
| Administrador preasignado | Carga y edita contenido, publica avisos y ve el total de cuentas | P13, P15, P16, P21 |
| Mentores, jueces, auspiciantes | Aparecen como fichas. No necesitan cuenta | P10, P15 |

## 4. Secciones

| Sección | Qué muestra | Quién mantiene |
| --- | --- | --- |
| Splash | Logo y Nooby originales | Equipo |
| Registro e ingreso | Nombre, correo, teléfono opcional, contraseña (S1), Google (pendiente) y privacidad | La persona |
| Agenda | Actividades por día y hora, con sede y enlace al mapa | Administrador |
| Mi ruta (dentro de Agenda) | Actividades guardadas, cruces, horarios incompletos y retiradas. Propuesta del equipo | La persona |
| Retos | Categoría, resumen, detalle general y novedades | Administrador |
| Mapa | Esquema de sedes y leyenda. Sin rastreo | Administrador, tras validar logística (S6) |
| Auspiciantes y mentores | Fichas de auspiciantes, mentores y jueces | Administrador (S6) |
| Anuncios | Título, texto, hora, urgencia (S7) e imagen opcional | Administrador |
| Perfil | Nombre, correo y teléfono | La persona |

La administración vive dentro de la app (S5). No es una sección para la cuenta general.

## 5. Reglas de negocio del cliente

| ID | Regla | Fuente |
| --- | --- | --- |
| D1 | Cualquier persona crea cuenta. No se valida inscripción, pago ni equipo | [P02](../cliente/respuestas.md#p02), [P05](../cliente/respuestas.md#p05) |
| D2 | Para consultar agenda, retos o mapa hay que ingresar | [P02](../cliente/respuestas.md#p02) |
| D3 | El acceso ofrece ingreso con Google | [P02](../cliente/respuestas.md#p02) |
| D4 | La cuenta pide nombre y correo. El teléfono es opcional | [P03](../cliente/respuestas.md#p03) |
| D5 | El administrador edita la agenda sin tocar código. El cambio se ve con conexión | [P04](../cliente/respuestas.md#p04), [P16](../cliente/respuestas.md#p16) |
| D6 | Retos muestra información general. Las novedades van ahí o en anuncios | [P06](../cliente/respuestas.md#p06), [P23](../cliente/respuestas.md#p23--visibilidad-previa-de-los-retos-pregunta-de-la-sesión) |
| D7 | La app no crea equipos ni recibe soluciones | [P05](../cliente/respuestas.md#p05), [P06](../cliente/respuestas.md#p06) |
| D8 | El mapa identifica las sedes. No rastrea la ubicación (ver E10) | [P07](../cliente/respuestas.md#p07), [P22](../cliente/respuestas.md#p22--privacidad-y-ubicación-pregunta-de-la-sesión) |
| D9 | Se ven las fichas de mentores y su especialidad | [P10](../cliente/respuestas.md#p10) |
| D10 | No se publica un contacto personal sin autorización | [P10](../cliente/respuestas.md#p10) |
| D11 | Un anuncio tiene texto y una imagen como máximo. Sin video | [P11](../cliente/respuestas.md#p11) |
| D12 | Los anuncios son para todas las cuentas | [P12](../cliente/respuestas.md#p12) |
| D13 | El administrador publica un anuncio en el momento | [P13](../cliente/respuestas.md#p13) |
| D14 | Una cuenta no ve el perfil de otra | [P14](../cliente/respuestas.md#p14) |
| D15 | Registrarse no da permisos de administrador, mentor, juez ni auspiciante | [P15](../cliente/respuestas.md#p15) |
| D16 | El administrador carga y edita retos y fichas sin tocar código | [P16](../cliente/respuestas.md#p16) |
| D17 | Logo y Nooby usan los archivos oficiales, sin alterarlos | [P01](../cliente/respuestas.md#p01), [P19](../cliente/respuestas.md#p19) |
| D18 | La app tiene una política de privacidad accesible | [P22](../cliente/respuestas.md#p22--privacidad-y-ubicación-pregunta-de-la-sesión) |
| D19 | El total de cuentas sale de los registros de la app | [P21](../cliente/respuestas.md#p21) |

## 6. Alcance del MVP

| Nivel | Incluye | Base |
| --- | --- | --- |
| **1 · Lo que pidió el cliente para el evento** | Agenda, retos y mapa. El ingreso que permite consultarlos | P17, D2, D5–D8 |
| **2 · Puede esperar al final del proyecto** | Splash, anuncios, auspiciantes y mentores, perfil, privacidad final, administración, total de cuentas, Google, Mi ruta | D3, D9–D19, E1–E6 |
| **3 · Fuera de alcance** | Equipos, entregas, pagos, inscripción, QR, ranking, chat, reservas de mentoría, notificaciones con la app cerrada, consulta sin conexión | P05, P06, P10, P17, P18 |

El estado de cada sección está en el [README](../../README.md#estado).

## 7. Mi ruta · propuesta del equipo

No la pidió el cliente. El equipo autorizó programarla el 3 de diciembre de 2026. **El docente la aprobó como parte de la entrega (A12 cerrado; registrado el 14 de diciembre de 2026).** Detalle en la [spec 06](../specs/06-mi-ruta.md).

| ID | Comportamiento |
| --- | --- |
| E1 | Guardar o quitar una actividad. No se duplica. La selección es privada |
| E2 | Ver lo guardado por fecha y hora. Si está vacío, volver a Agenda |
| E3 | Avisar «Cruce de horario» si inicio A < fin B e inicio B < fin A. Actividades contiguas no se cruzan |
| E4 | Sin fecha, inicio o fin: «Horario incompleto». No inventar horas |
| E5 | Reflejar cambios publicados. Si se retira una actividad: «Actividad retirada» |
| E6 | Guardar no reserva, no inscribe y no acredita asistencia |

### Otras propuestas del equipo (14 de diciembre de 2026)

| ID | Comportamiento |
| --- | --- |
| E7 | La barra de navegación lleva un ícono por pestaña, con el estilo de DESIGN.md (trazo recto, lima cuando está activa) |
| E8 | Mentores y jueces, y auspiciantes, van en secciones separadas. Cada ficha abre su detalle: especialidad u organización, descripción, sitio web y contacto solo si está autorizado (D10). Mientras no lleguen las fichas oficiales, se usan fichas ficticias rotuladas «Muestra» |
| E9 | El mapa muestra el campus real de la USFQ en Cumbayá, en 3D (MapLibre con datos de OpenStreetMap). Se puede girar, inclinar, acercar y volver al centro. Cada sede se marca con su número sobre su edificio; tocarla la elige en la lista y elegirla en la lista lleva el mapa hasta ella. Sin etiquetas de «Por confirmar» ni avisos sobre el plano: la atribución de OpenStreetMap queda en el botón ⓘ del mapa |
| E10 | «Cómo llegar» a una sede: solo si la persona lo toca, la app pide permiso de ubicación, muestra su punto en el mapa y una ruta a pie hasta el edificio, con distancia y tiempo. La ubicación se usa solo en el teléfono, no se guarda ni se envía a Firebase, y se deja de leer al tocar «Dejar de guiar» o salir del mapa. Si no hay permiso o se está lejos del campus, ofrece abrir la ruta en Google Maps. Respeta P22: no se rastrea la ubicación. Falta que el cliente lo confirme (A14) |
| E11 | La barra tiene una pestaña **Aliados** con su ícono. Dentro, un selector separa **Mentores**, **Jueces** y **Auspiciantes**. Cada ficha muestra una vista previa de la foto (mentores y jueces) o del logo (auspiciantes); sin foto, las iniciales. Tocar la ficha abre su detalle. Foto o logo solo por enlace https y, si es de una persona real, con su autorización (A8). Las fichas de muestra usan ilustraciones generadas (DiceBear), no fotos de personas reales |

## 8. Requisitos no funcionales

- React Native, Expo SDK 58 y Firebase.
- Se prueba con Expo Go en Android. Falta probar en iOS (A10).
- Idioma: español (S8).
- Texto con contraste 4,5:1 o más. Controles de 48 o más.
- Si falla la red, se explica y se puede reintentar.
- De la persona se guardan los datos de D4 y, si usa Mi ruta, las actividades que elige. Las reglas de Firebase protegen perfiles, selecciones y permisos.
- No se pide ubicación.

## 9. Métricas de éxito

| Medida | Cómo se mide | Meta |
| --- | --- | --- |
| Cuentas registradas | Total en el panel de administración | Sin meta acordada (A10) |
| Consulta útil | La persona encuentra una actividad, un reto y una sede | Umbral por acordar |
| Contenido al día | Un cambio publicado aparece en otra cuenta | Tiempo por acordar (A3) |

## 10. Supuestos del equipo

| ID | Supuesto |
| --- | --- |
| S1 | Además de Google hay ingreso con correo y contraseña, con recuperación |
| S2 | La agenda se ordena por hora y enlaza al mapa |
| S3 | Navegación: Agenda, Retos, Mapa y Más |
| S4 | La persona edita nombre y teléfono y puede cerrar sesión |
| S5 | La administración está dentro de la app y solo la ve el administrador |
| S6 | El administrador publica sedes y auspiciantes después de que logística y alianzas los validen |
| S7 | Un anuncio puede marcarse como urgente. Solo cambia cómo se ve |
| S8 | La app está en español |
| S9 | El total de cuentas se cuenta en un registro sin datos personales |
| S10 | Auspiciantes sin niveles mientras no se confirmen |

## 11. Puntos abiertos

La lista con prioridad y responsable está en [preguntas.md](../preguntas.md).

| ID | Tema |
| --- | --- |
| A1 | Fechas, horarios, aforo, plano y sedes |
| A2 | Wifi y zonas sin señal |
| A3 | Cronograma y tiempo aceptable para ver un cambio |
| A4 | Contenido autorizado de retos |
| A5 | Métodos de acceso además de Google |
| A6 | Privacidad, retención, eliminación y exportación |
| A7 | Auspiciantes: lista, campos y niveles |
| A8 | Mentores y jueces: fichas, fotos y contacto |
| A9 | Responsable de mapa y auspiciantes |
| A10 | Dispositivos, idiomas y metas |
| A11 | Cerrado: el 3 de diciembre vuelve la paleta original |
| A12 | Cerrado: el docente aprobó Mi ruta como parte de la entrega (registrado el 14 de diciembre de 2026) |
| A14 | E10 usa la ubicación de forma opcional para «Cómo llegar». Confirmar con el cliente que no contradice P22 |
| A13 | Google (D3) no funciona en Expo Go: solo en la app instalada (APK de EAS Build). El equipo decide hacerlo el 15 de diciembre. Falta que el cliente confirme si quiere Google en el evento |

## 12. Tabla de cambios

| Fecha | Avance | Cambio | Afecta |
| --- | --- | --- | --- |
| 2026-11 | Avance 2 | Primera versión del PRD a partir de las respuestas del cliente: D1–D19, S1–S10, A1–A10 | Todo |
| 2026-12-03 | Avance 3 | MVP en tres niveles (§6). Mi ruta como propuesta del equipo (E1–E6, A12). Vuelve la paleta original (A11 cerrado) | §6, §7, DESIGN.md |
| 2026-12-03 | Avance 3 | App construida con Expo y probada contra emuladores de Firebase. Specs 01–06 | Specs |
| 2026-12-14 | Final | Proyecto real de Firebase `interact2hack-usfq` con reglas publicadas; contenido de muestra cargado | D5, D15, spec 05 |
| 2026-12-14 | Final | El modo demostración ahora rechaza una contraseña equivocada (antes aceptaba cualquiera de 8 caracteres) | D2, spec 01 |
| 2026-12-14 | Final | Mensaje de error con el nombre de la sección, según la voz de DESIGN.md §6 | DESIGN.md §6 |
| 2026-12-14 | Final | Historias HU-01 a HU-29 y tablas criterio → verificación en cada spec | docs/historias, docs/specs |
| 2026-12-14 | Final | Brief y brand board unidos en un solo archivo | docs/diseno |
| 2026-12-14 | Final | Google (D3) queda pendiente en Expo Go: nuevo punto abierto A13 | D3, HU-06 |
| 2026-12-15 | Final | Google (D3) funciona en la app instalada (APK de EAS Build). En Expo Go el botón sigue deshabilitado y dice «Solo en la app instalada». La primera vez se crea el perfil con el nombre y el correo de Google | D3, A13, HU-06, spec 01 |
| 2026-12-14 | Final | Pestaña Aliados en la barra con Mentores, Jueces y Auspiciantes, y foto o logo de vista previa en cada ficha (E11). Salen de «Más» | E8, E11, spec 04, HU-37, HU-38, DESIGN.md |
| 2026-12-14 | Final | El docente aprueba Mi ruta (A12 cerrado) | §7, A12, HU de Mi ruta, spec 06 |
| 2026-12-14 | Final | Descripciones internas de las sedes; la sede 4 es el Teatro Casa Blanca; se quitan «Por confirmar» y el aviso del mapa; «Cómo llegar» con ubicación opcional (E10, A14). D8 pasa a «no rastrea la ubicación» | D8, E9, E10, spec 02, HU-36, privacidad |
| 2026-12-14 | Final | Sedes marcadas en el mapa 3D: Miguel de Santiago, Teatro Calderón de la Barca, Da Vinci, Casa Blanca y Salón Azul (Darwin). Se corrige el dato anterior: Calderón de la Barca es un teatro junto al Hall Principal, no el Edificio Da Vinci | §2, E9, spec 02, HU-35 |
| 2026-12-14 | Final | Íconos en la barra (E7); mentores y auspiciantes separados, con ficha de detalle y fichas ficticias (E8); mapa 3D del campus USFQ (E9) | DESIGN.md, specs 02 y 04, HU-30 a HU-34 |
