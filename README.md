# Interact2Hack · Proyecto final

Guía móvil del hackatón Interact2Hack (USFQ, 19–21 de febrero de 2027): agenda, Mi ruta, retos, mapa, anuncios, aliados y mentores, perfil y privacidad. Expo SDK 58, Expo Router y Firebase (Authentication y Firestore).

## Integrantes

| Integrante | Aporte |
| --- | --- |
| Nayeli Amores | **Acceso** (registro, ingreso, recuperar contraseña), **Agenda y Mi ruta**, y **Mapa**: ubicó las sedes con el plano oficial y Google Maps, escribió sus descripciones y definió «Cómo llegar». **Documentos:** respuestas del cliente, PRD y tabla de cambios, historias de EP1, EP2 y EP6. **Diseño:** íconos de la barra y revisión contra DESIGN.md |
| Nahim Escudero | **Retos**, **Anuncios**, **Aliados** (mentores, jueces y auspiciantes, con sus fichas y fotos), **Perfil** y **Privacidad**, y **Administración y Firebase**: panel, reglas y sus pruebas. **Documentos:** historias de EP3, EP4 y EP5, specs con su tabla de verificación y `docs/verificacion.md`. **Pruebas:** recorrido en Expo Go en el teléfono y capturas |

El trabajo se dividió en dos partes iguales: cuatro de las ocho secciones para cada integrante, y la mitad de los documentos.

## Cómo correrla

Necesitas Node 24 y **Expo Go** (SDK 58) en el teléfono.

```powershell
npm install
```

```powershell
npx expo start
```

Escanea el QR con Expo Go; teléfono y computadora en la misma red. Con un emulador de Android abierto, pulsa `a`.

### Con Firebase

1. Copia `.env.example` como `.env` y completa los cuatro valores de la consola de Firebase (proyecto `interact2hack-usfq`). Guía: [docs/firebase.md](docs/firebase.md).
2. `.env` está en `.gitignore`. **Nunca** se sube ni se pega en un chat.
3. Reinicia con `npx expo start --clear`.

### Sin Firebase

Sin `.env`, la app arranca en **modo demostración**: los datos se guardan en el teléfono y la pantalla de ingreso ofrece entrar como administrador de muestra.

## Qué está hecho

| Sección | Cómo se llega | Estado |
| --- | --- | --- |
| Splash con logo y Nooby | Al abrir | Hecha |
| Crear cuenta, ingresar, recuperar contraseña | Sin sesión | Hecha, con Firebase Authentication |
| 1 · Agenda | Barra | Hecha, en vivo desde Firestore |
| 2 · Mi ruta | Dentro de Agenda | Hecha (propuesta del equipo, E1–E6) |
| 3 · Retos y detalle | Barra | Hecha |
| 4 · Mapa | Barra | Campus USFQ en 3D (MapLibre + OpenStreetMap) con las 5 sedes marcadas: Miguel de Santiago, Teatro Calderón de la Barca, Da Vinci, Teatro Casa Blanca y Salón Azul. «Cómo llegar» muestra tu ubicación y la ruta a pie, solo si lo tocas |
| 5 · Anuncios | Más | Hecha |
| 6 · Mentores, jueces y auspiciantes | Barra: pestaña Aliados, con un selector de tres | Hecha, con fichas ficticias, foto o logo de vista previa (ilustraciones generadas) y detalle de cada ficha |
| 7 · Perfil | Más | Hecha |
| 8 · Privacidad | Más y pantalla de ingreso | Hecha como borrador |
| Administración y total de cuentas | Más (solo administrador) | Hecha |
| Estados de carga, vacío (con Nooby) y error con «Reintentar» | Todas las pantallas con datos | Hechos ([19](docs/capturas/19-estado-vacio.jpg), [20](docs/capturas/20-estado-error.jpg), [21](docs/capturas/21-estado-cargando.jpg)) |
| Reglas de seguridad | `firestore.rules` | Publicadas y probadas en el proyecto real |

Todas las pantallas están en [docs/capturas/](docs/capturas/). Las pruebas y los recorridos están en [docs/verificacion.md](docs/verificacion.md).

## Qué falta

- **Ingreso con Google (D3):** Expo Go no lo admite; necesita una compilación propia (PRD A13). El botón aparece deshabilitado con «Pendiente».
- **Confirmar con logística** qué sedes se usan en el evento (P07). Ya están marcadas en el mapa.
- **Contenido oficial:** agenda, retos, auspiciantes, mentores y jueces (A4, A7, A8).
- **Política de privacidad aprobada** por la universidad (A6).
- Probar Expo Go en un teléfono físico contra el proyecto real.

## Datos de prueba

**Todo el contenido de la app es de muestra.** No son datos oficiales del evento.

- Cada elemento tiene `muestra: true` y se ve con la etiqueta «Muestra» en pantalla.
- Vienen de [`src/datos/muestra.ts`](src/datos/muestra.ts). Se cargan con «Cargar contenido de muestra» en el panel o con `npm run cargar-muestras`.
- [`pruebas/cuentas-de-prueba.json`](pruebas/cuentas-de-prueba.json) tiene cuentas ficticias (`@demo.test`). La cuenta administradora real vive en `pruebas/cuentas-firebase.local.json`, que no se sube.

## Pruebas

| Comando | Qué prueba |
| --- | --- |
| `npm run tipos` | TypeScript |
| `npm test` | Lógica y contraste de colores (25) |
| `npm run test:produccion` | Reglas en el proyecto real (10). Necesita `.env` |
| `npm run test:reglas` | Reglas en emuladores (13). Necesita Java y Firebase CLI |

## Cómo trabajamos (spec-driven)

```text
Decisión del PRD (D/E/S) → historia → spec → código → verificación
```

| Documento | Contenido |
| --- | --- |
| [Respuestas del cliente](docs/cliente/respuestas.md) | La fuente |
| [PRD](docs/prd/interact2hack.md) | Decisiones, MVP, supuestos, puntos abiertos y tabla de cambios |
| [Historias](docs/historias/) | 6 épicas y 29 historias, cada una con su D, E o S |
| [Specs](docs/specs/) | Una por épica, con tabla criterio → verificación |
| [Verificación](docs/verificacion.md) | Lo que se ejecutó y lo que no |
| [DESIGN.md](DESIGN.md) | Sistema de diseño; los valores están en [`src/tema/`](src/tema/) |
| [Brief y brand board](docs/diseno/brief-y-brand-board.html) | Un solo HTML. Se regenera con `npm run brand-board` |
| [Preguntas](docs/preguntas.md) | Preguntas abiertas, con prioridad y responsable |
| [Firebase](docs/firebase.md) | Proyecto, reglas, administradores y emuladores |
| [Uso de IA](docs/IA.md) | Prompts, qué generó el agente y qué corregimos |

### Harness del agente

- [`AGENTS.md`](AGENTS.md): reglas para cualquier agente. [`CLAUDE.md`](CLAUDE.md) lo importa.
- `.claude/skills/`: `nueva-historia` y `revisar-diseno`.
- `.claude/hooks/`: `proteger-secretos` (bloquea `.env`) y `revisar-tokens` (bloquea colores y medidas fijos en pantallas).

## Carpetas

```text
src/app/         Pantallas (Expo Router)
src/components/  Componentes de DESIGN.md
src/tema/        Tokens
src/datos/       Modo demostración y Firebase
src/estado/      Sesión y lecturas
src/logica/      Reglas sin interfaz
pruebas/         Pruebas automáticas y de reglas
scripts/         Brand board y carga de muestras
assets/          Fuentes, logo y Nooby
docs/            Cliente, PRD, historias, specs, diseño, IA y capturas
.claude/         Skills, hooks y launch.json
```
