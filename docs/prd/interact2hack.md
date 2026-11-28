# PRD · Interact2Hack

Avance 2 · 27 de noviembre de 2026 · Nayeli Amores y Nahim Escudero.

Fuente: [respuestas del cliente](../cliente/respuestas.md). Las reglas D son confirmaciones o preferencias expresas; las propuestas del equipo se identifican aparte. Este avance documenta el producto y su identidad estática. La implementación corresponde al Avance 3. La nueva instrucción del equipo solicita una identidad diferente de la referencia y una función propia; se propone «Mi ruta», separada de los pedidos confirmados del cliente.

## 1. Resumen

Interact2Hack es una guía móvil del evento para asistentes y personas interesadas, participen o no en el hackatón. Permite consultar principalmente agenda, información general de retos y mapa, además de conocer aliados y mentores y leer avisos operativos. Por preferencia del cliente, la consulta requiere una cuenta abierta a cualquier persona. El registro permite medir el interés por la app de manera independiente a las inscripciones y pagos del evento; no acredita participación ni pertenencia a un equipo.

## 2. El evento

| Dato | Evidencia disponible | Estado / fuente |
| --- | --- | --- |
| Edición | Los recursos llevan la etiqueta Interact2Hack 2027 | Referencia de edición, no de calendario; [P18](../cliente/respuestas.md#p18) |
| Fechas anunciadas | 19, 20 y 21 de febrero de 2027, en la portada de la presentación incrustada en el brand board entregado | Evidencia visual: `docs/diseno/referencias/01-portada.jpg`; ratificar vigencia con organización; P18 |
| Duración y horario | No confirmados; tres días anunciados no equivalen a una duración en horas | Pendiente con organización; P18 |
| Lugar | Campus Cumbayá, USFQ (portada de presentación). Sedes indicadas: Casa Blanca, Salón Azul y Calderón de la Barca, en el Edificio Da Vinci | Nomenclatura y ubicación por corroborar con plano oficial; [P07](../cliente/respuestas.md#p07) |
| Aforo | Se mencionaron aproximadamente 300 participantes | No confirmado como aforo; P18 |
| Conectividad | No hay diagnóstico de wifi, señal o capacidad | Pendiente con TI/logística; P18 |

El índice oficial de recursos no contiene plano. La presentación enlazada no pudo consultarse en línea, pero se revisaron sus láminas incrustadas en el HTML entregado: la portada aporta las fechas anunciadas y el campus. No aporta nomenclatura de sedes, aforo ni conectividad. Ninguna hora de las maquetas constituye cronograma oficial.

## 3. Usuarios y roles

| Persona / rol | Puede ver y hacer | Mantenimiento / fuente |
| --- | --- | --- |
| Persona sin sesión | Ver entrada de marca, acceso a registro/inicio y política de privacidad; crear cuenta | Consulta informativa tras autenticarse, por preferencia del cliente; P02, P22 |
| Cuenta general | Consultar agenda, retos, mapa, aliados, mentores y avisos; ver su perfil privado | Abierta a participantes y público interesado; P02, P14, P15 |
| Administrador preasignado | Cargar y actualizar agenda, retos, fichas y publicar anuncios; consultar la métrica de cuentas | No se obtiene este permiso mediante registro general; P13, P15, P16, P21 |
| Mentores, jueces y auspiciantes | Aparecen como fichas informativas; no requieren cuentas especiales para aparecer | Información suministrada por organización; P10, P15, P16 |

La cuenta general no accede a perfiles ajenos. Permisos administrativos sobre datos personales y mecanismo de exportación quedan por delimitar con el cliente (P14, P21, P22).

## 4. Secciones de la app

| Sección | Qué hace | Qué muestra | Quién mantiene el contenido |
| --- | --- | --- | --- |
| Splash con Nooby | Identifica la app al abrirla y conduce al acceso o consulta según sesión | Logo oficial y Nooby originales. Estado de apertura con texto | Equipo integra archivos oficiales; cliente valida marca (P01, P19). Transición según sesión: propuesta del equipo |
| Registro e inicio de sesión | Permite crear una cuenta general e ingresar, incluida la integración con Google solicitada | Nombre, correo, teléfono opcional y acceso a privacidad; método alternativo pendiente | Persona aporta sus datos; cliente define validación y textos de privacidad; equipo prepara el flujo (P02, P03, P22) |
| Agenda | Ayuda a consultar qué sucede y dónde | Actividades, horarios y sedes suministrados; orden por hora y vínculo al mapa propuestos; acceso a Mi ruta y guardado de actividades como aporte nuevo del equipo | Administrador precarga y actualiza; organización entrega cronograma (P04, P07, P17) |
| Retos | Informa de qué trata cada reto y comunica novedades | Información general, categorías y actualizaciones del día; aviso cuando falte contenido | Administrador publica material autorizado de responsables de retos. Puede comunicar novedades en anuncios (P06, P16, P23) |
| Mapa | Orienta a quienes no conocen el campus | Plano y sedes verificadas; leyenda textual propuesta. No rastrea ubicación | Responsable de logística valida; administrador publica: asignación propuesta por confirmar (P07, P16, P22) |
| Auspiciantes y mentores | Da visibilidad a quienes apoyan y ayuda a conocer especialidades | Ficha informativa de auspiciante; perfil y especialidad de mentor. Jueces como fichas si organización los entrega | Administrador carga mentores y jueces; alianzas suministra auspiciantes y aprueba material: responsable propuesto (P08–P10, P15, P16) |
| Anuncios | Comunica avisos operativos generales publicados en el momento | Texto y hasta una imagen; título y hora propuestos para ordenar lectura | Administrador redacta y publica; sin flujo de aprobación previo definido (P11–P13) |
| Perfil | Permite consultar los datos propios de cuenta | Nombre, correo y teléfono opcional; acceso a privacidad. Cerrar sesión y edición: propuestas del equipo | Persona mantiene datos permitidos; cliente define permisos y retención. No hay QR ni credencial confirmados (P03, P14, P22) |

«Mi ruta» es una subvista propuesta de Agenda, no una novena sección principal. La persona selecciona actividades; el administrador mantiene sus horarios oficiales. Nooby puede tener aparición desde el centro con crecimiento uniforme en el diseño, aplicado al archivo original completo; no se atribuye al cliente una animación oficial recibida.

Campos propuestos (hora de publicación, estados temporales, descripción breve, enlaces y orden de listas) son decisiones de presentación a validar, no nuevas exigencias del cliente. No publicar contactos personales de mentores sin autorización (P10).

## 5. Reglas de negocio

Cada fila describe una conducta comprobable. La columna de evidencia distingue la preferencia adoptada de los pedidos confirmados.

| ID | Regla verificable | Evidencia y origen |
| --- | --- | --- |
| D1 | Una persona puede crear cuenta aunque no esté inscrita, no haya pagado o no forme parte de un equipo | Confirmado; [P02](../cliente/respuestas.md#p02), [P05](../cliente/respuestas.md#p05) |
| D2 | Antes de consultar agenda, retos o mapa, una persona sin sesión debe acceder a una cuenta | Preferencia expresa del cliente adoptada para MVP; [P02](../cliente/respuestas.md#p02) |
| D3 | El acceso ofrece inicio de sesión con Google | Solicitud confirmada, sin afirmar exclusividad; [P02](../cliente/respuestas.md#p02) |
| D4 | La cuenta recoge nombre y correo y permite continuar sin teléfono | Aclaración confirmada; [P03](../cliente/respuestas.md#p03) |
| D5 | El administrador puede precargar y modificar la agenda sin editar código; la consulta refleja el contenido publicado al actualizar con conexión | Confirmado; [P04](../cliente/respuestas.md#p04), [P16](../cliente/respuestas.md#p16). Latencia por acordar |
| D6 | Las páginas de retos muestran información general; las novedades del día se publican en esa sección o en anuncios | Confirmado; [P06](../cliente/respuestas.md#p06), [P23](../cliente/respuestas.md#p23--visibilidad-previa-de-los-retos-pregunta-de-la-sesión) |
| D7 | La app no crea equipos ni recibe soluciones finales | Confirmado: ambas tareas ocurren fuera; [P05](../cliente/respuestas.md#p05), [P06](../cliente/respuestas.md#p06) |
| D8 | El mapa permite identificar las sedes principales del evento sin solicitar rastreo de ubicación | Confirmado; nombres sujetos a validación; [P07](../cliente/respuestas.md#p07), [P22](../cliente/respuestas.md#p22--privacidad-y-ubicación-pregunta-de-la-sesión) |
| D9 | La consulta permite ver las fichas de mentores y su especialidad | Obligatorio; [P10](../cliente/respuestas.md#p10) |
| D10 | No se publica un contacto personal de mentor o juez sin su autorización | Confirmado; [P10](../cliente/respuestas.md#p10) |
| D11 | Un anuncio admite texto y como máximo una imagen, sin video publicitario que interrumpa la consulta | Confirmado; [P11](../cliente/respuestas.md#p11) |
| D12 | Los anuncios publicados se muestran a todas las cuentas generales, sin segmentación por equipo, reto o rol | Confirmado; [P12](../cliente/respuestas.md#p12) |
| D13 | El administrador puede redactar y publicar un anuncio en el momento | Confirmado; [P13](../cliente/respuestas.md#p13) |
| D14 | Una cuenta general no puede consultar el perfil personal de otra | Confirmado; [P14](../cliente/respuestas.md#p14) |
| D15 | Registrarse como cuenta general no permite asignarse permisos administrativos, de mentor, juez o auspiciante | Confirmado; administrador preasignado y fichas separadas; [P15](../cliente/respuestas.md#p15) |
| D16 | El administrador puede cargar y modificar retos y fichas de mentores y jueces sin editar código | Confirmado; [P16](../cliente/respuestas.md#p16) |
| D17 | El logo y Nooby se presentan usando los archivos oficiales recibidos, sin alterarlos | Consigna y aclaración; [P01](../cliente/respuestas.md#p01), [P19](../cliente/respuestas.md#p19) |
| D18 | La app permite consultar una política de privacidad accesible | Confirmado; [P22](../cliente/respuestas.md#p22--privacidad-y-ubicación-pregunta-de-la-sesión) |
| D19 | El recuento de cuentas de la app se obtiene de sus registros, independientemente de pagos e inscripciones al hackatón | Confirmado; [P21](../cliente/respuestas.md#p21). Exportación mencionada, formato pendiente |

## 6. Alcance del MVP

| Nivel | Incluye | Base |
| --- | --- | --- |
| Prioridad durante el evento | Consulta de **agenda, retos y mapa**; se conservan como núcleo de orientación | P17; D5–D8 |
| Necesario para el flujo acordado | Splash con Nooby, acceso con cuenta y Google, perfil privado mínimo, avisos generales, fichas de auspiciantes y mentores; mantenimiento de contenidos y recuento de cuentas | Ocho secciones de consigna; D1–D19 |
| Aporte propio para el MVP propuesto | Mi ruta: guardar actividades, verlas por horario y advertir cruces; subvista de Agenda | Nuevo encargo del equipo; relacionado con P04 y P17, pendiente de validar con cliente/docente |
| Opciones, no comprometidas | Consulta sin conexión, notificaciones con la app cerrada, contacto autorizado o reserva de mentoría, encuesta posterior, campos extra de perfil, panel administrativo separado | P10, P11, P14, P16–P18 |
| Fuera de alcance | Formación de equipos, recepción de soluciones, pagos e inscripción al evento | P05, P06, P17 |
| Sin requisito confirmado | Código de un solo uso, QR/credencial, segmentación, ranking, chat, jerarquías de auspicio, información exhaustiva de retos | No añadir como obligación; P02, P06, P09, P12, P14, P17 |

### Mi ruta · propuesta del equipo

**Origen:** nueva instrucción comunicada por el equipo: diferenciar esencia y diseño y añadir una funcionalidad. P04 y P17 justifican el problema de consulta, pero no son evidencia de que el cliente pidiera una agenda personal. Estas reglas E son de la propuesta; no se mezclan con D1–D19.

| ID | Comportamiento propuesto verificable |
| --- | --- |
| E1 | Una cuenta general puede guardar o quitar una actividad de su selección. El mismo identificador no se guarda dos veces; la selección es privada |
| E2 | Mi ruta muestra las actividades guardadas por fecha y hora de inicio; un estado vacío ofrece volver a Agenda |
| E3 | Se avisa «Cruce de horario» cuando dos intervalos del mismo día se superponen: inicio A < fin B e inicio B < fin A. Dos actividades contiguas no generan aviso. Se muestran las actividades implicadas y sus horas; el aviso no obliga a quitar ninguna |
| E4 | Si falta inicio, fin o fecha oficial de una actividad, se indica «Horario incompleto: no podemos comprobar cruces». No se inventan horas ni se presenta un recorrido verificado |
| E5 | Al consultar con conexión, un cambio publicado de horario se refleja en la selección y se recalculan los cruces. Si se retira una actividad guardada, se muestra «Actividad retirada» y se permite quitarla; no se elimina silenciosamente |
| E6 | Guardar una actividad no reserva cupo, inscribe al evento, acredita asistencia ni concede prioridad. No se solicitan ubicación ni datos personales nuevos |

La selección es del usuario; organización mantiene los contenidos y las horas de las actividades. Al implementar se definirá su persistencia privada por cuenta y el tratamiento de esas preferencias. No se presupone consulta sin conexión. Horas de inicio/fin, manejo de retiradas, viabilidad y prioridad deben validarse con cliente y docente antes del Avance 3.

Para el Avance 2: cuarta maqueta de Mi ruta y demostración local de selección y aviso de cruce mediante controles HTML y CSS, con intervalos de muestra. La demostración no sincroniza con la maqueta de Agenda ni persiste datos; al recargar vuelve a su estado inicial. La lógica general E1–E6 es contrato propuesto para el Avance 3, no una app ya construida.

El Avance 2 entrega solo documentación y un brand board estático. No implementa la app ni una administración funcional. El mecanismo de edición se resolverá en el Avance 3 sin perder la prioridad de consulta del evento.

## 7. Requisitos no funcionales

- **Restricción técnica del curso:** React Native, Expo y Firebase; implementación en el Avance 3, sin proyecto de aplicación en este avance.
- **Plataformas:** propuesta del equipo: contemplar Android e iOS; confirmar dispositivos y criterio de prueba con cliente/docente (P20). Publicación en tiendas a cargo de universidad, fuera del proyecto.
- **Idioma:** español como propuesta inicial coherente con la sesión; validar si se requiere otro idioma.
- **Accesibilidad propuesta:** contraste de texto mínimo 4,5:1, controles de al menos 44 de alto, etiquetas explícitas y estados expresados con texto; lectura y ampliación sin pérdida de información.
- **Conexión:** consulta sin conexión es opcional (P18). Sin red, informar el fallo y permitir reintentar; no prometer sincronización ni datos guardados hasta definirlos. No se fija rendimiento sin diagnóstico de red.
- **Privacidad:** minimizar datos (D4), proteger perfiles (D14) y permisos (D15), publicar política (D18), no rastrear ubicación (D8). Cliente/universidad debe definir finalidad, retención, eliminación, contacto responsable y acceso administrativo antes de usar datos reales.
- **Mantenimiento:** la organización podrá actualizar contenidos sin editar código (D5, D16). Medio administrativo y tiempo de propagación pendientes.

## 8. Métricas de éxito

| Medida | Cómo se evalúa | Meta y estado |
| --- | --- | --- |
| Cuentas registradas de la app | Recuento de cuentas únicas; no confundir cuentas con descargas, asistentes ni usuarios activos | Pedido del cliente (P21); meta numérica y exportación por acordar |
| Utilidad de agenda, retos y mapa | Propuesta: observar si una persona encuentra una actividad, una categoría y una sede con datos validados | Validación propuesta; muestra y umbral por acordar con cliente |
| Utilidad de Mi ruta | Propuesta: guardar actividades, detectar un cruce y quitar una selección de muestra; no confundir guardado con reserva | Aporte del equipo; metas y validación con cliente/docente pendientes |
| Contenido actualizado | Propuesta: administrador publica cambio y cuenta general verifica que aparece al actualizar con conexión | Deriva de P04/P16; tiempo objetivo por acordar |

No se presentan 300 registros ni porcentajes de adopción como metas aprobadas. El éxito del experimento de uso se revisará con la organización.

## 9. Supuestos y puntos abiertos

**Supuestos del equipo por validar:** agenda ordenada por hora con vínculo al mapa; navegación Agenda/Retos/Mapa y menú Más para las otras secciones; teléfono editable y opción de cerrar sesión; fichas de aliados con igual jerarquía mientras no se confirmen niveles. Las maquetas usan datos rotulados como muestra y no describen funcionalidades ya construidas.

| Punto | Falta confirmar | Con quién / origen |
| --- | --- | --- |
| A1 | Fechas, duración, aforo, plano, nombres y ubicación exacta de las sedes | Organización y logística; P07, P18 |
| A2 | Wifi, capacidad y zonas sin señal; viabilidad de consulta sin conexión opcional | TI de universidad / organización; P18 |
| A3 | Cronograma final, frecuencia de cambios y tiempo de propagación aceptable | Administrador y organización; P04, P16 |
| A4 | Contenido general autorizado de retos y cuándo publicarlo; canal externo para detalles y soluciones | Cliente y responsables de retos; P06, P23 |
| A5 | Método de acceso adicional a Google, datos faltantes y recuperación de acceso | Cliente; P02, P03 |
| A6 | Privacidad: finalidades, retención, eliminación, consulta administrativa, exportación y permisos | Cliente / responsable de datos de universidad; P14, P21, P22 |
| A7 | Lista, campos y niveles de auspiciantes; nombres transcritos de forma incierta, no publicarlos como definitivos | Responsable de alianzas / cliente; P08, P09 |
| A8 | Mentores y jueces: fichas, especialidades, fotos y autorización de contacto; reservas opcionales | Organización y personas involucradas; P10, P15, P16 |
| A9 | Responsable nominal de mapa y auspiciantes; mecanismo de administración | Cliente / logística / alianzas; P16 |
| A10 | Plataformas, dispositivos de prueba, idiomas y metas de éxito | Cliente y docente; P20, P21 |
| A11 · Cerrado | El equipo aprobó «Modo Crear», sus valores visuales, Mi ruta como aporte propuesto y la aparición de Nooby el 27 de noviembre de 2026 antes del commit. La validación funcional con cliente/docente permanece en A12 | Aprobación expresa del equipo; consigna del Avance 2 |
| A12 | Validar Mi ruta E1–E6, horas de fin oficiales, selección privada, cambios y retiradas; alcance para Avance 3 | Cliente y docente; propuesta del equipo |

No hay épicas ni historias en este avance.
