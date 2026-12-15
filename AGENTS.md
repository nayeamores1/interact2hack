# AGENTS.md · Interact2Hack

Instrucciones para cualquier agente (Claude Code, Codex u otro) que trabaje en este repositorio.
Léelas completas antes de tocar código o documentos.

## Qué es

Guía móvil del hackatón Interact2Hack (USFQ, 19–21 de febrero de 2027): agenda, Mi ruta, retos, mapa, anuncios, aliados y mentores, perfil y administración.
React Native con **Expo SDK 58** y **Expo Router**, datos en **Firebase** (Authentication con correo y Firestore).
Se prueba en **Expo Go**. Sin `.env` arranca en **modo demostración** con datos guardados en el teléfono.

## Fuentes de verdad, en este orden

1. [`docs/cliente/respuestas.md`](docs/cliente/respuestas.md): lo que dijo el cliente.
2. [`docs/prd/interact2hack.md`](docs/prd/interact2hack.md): decisiones **D**, propuestas **E**, supuestos **S** y puntos abiertos **A**.
3. [`docs/historias/`](docs/historias/): épicas e historias. Cada historia cita su D, E o S.
4. [`docs/specs/`](docs/specs/): una spec por historia construida, con su tabla **criterio → verificación**.
5. [`DESIGN.md`](DESIGN.md) y [`src/tema/tokens.ts`](src/tema/tokens.ts): cómo se ve.

Si dos fuentes chocan, manda la de arriba. Si algo **no está en el PRD**, no lo programes: anótalo en «Supuestos» (S) o en «Puntos abiertos» (A) del PRD y en [`docs/preguntas.md`](docs/preguntas.md).

## Cadena spec-driven (obligatoria)

```text
Decisión del PRD (D/E/S) → historia (docs/historias) → spec (docs/specs) → código → verificación
```

- **El código de una historia nunca entra antes que su spec.** Primero un commit `docs:` con la historia y la spec; después el commit `feat:` o `fix:`.
- Cada criterio de la spec tiene una fila en su tabla con **cómo se verifica** (prueba automática, prueba de reglas o recorrido manual) y su estado.
- Al cerrar una historia, marca su estado en la spec y en [`docs/verificacion.md`](docs/verificacion.md).
- Si cambias el alcance, añade una fila a la **tabla de cambios** del PRD.
- Usa la skill `nueva-historia` (`.claude/skills/nueva-historia/`) para abrir una historia nueva.

## Diseño: los tokens mandan

- Colores, espacios, radios, tipografía y movimiento salen de `src/tema/` (`colores`, `espacio`, `radio`, `texto`, `medidas`, `movimiento`), con los nombres de DESIGN.md.
- **Prohibido** escribir en `src/app/` o `src/components/` un color (`#hex`, `rgb()`), un espacio o un tamaño de letra fijo. El hook `revisar-tokens` lo detecta.
- Reutiliza los componentes de DESIGN.md §3 antes de crear uno. Si creas uno, documéntalo ahí.
- Toda pantalla con datos usa `Lista` o `EstadoPantalla` y cubre **cargando, vacío (con Nooby) y error con «Reintentar»**.
- Textos: la voz de DESIGN.md §6 (tuteo, frases cortas, verbo primero). Nada de inglés en la interfaz.
- Logo y Nooby: archivos originales de `assets/marca/`, sin recolorear, recortar ni deformar (D17).
- Usa la skill `revisar-diseno` antes de dar por terminada una pantalla.

## Datos

- Contenido que el cliente no entregó: usa `src/datos/muestra.ts`, con `muestra: true` y rotulado «Muestra» en pantalla.
- Firestore: las colecciones y permisos están en [spec 05](docs/specs/05-administracion-y-firebase.md) y en `firestore.rules`. Si tocas una regla, añade su prueba en `pruebas/reglas/`.
- Nadie se vuelve administrador desde la app (D15). Los administradores se crean en `admins/{uid}` desde la consola.

## Secretos

- La configuración de Firebase va en `.env`, que está en `.gitignore`. El repositorio solo tiene `.env.example`.
- **Nunca** pegues la configuración, claves ni contraseñas en el chat del agente ni en un commit.
- Las cuentas reales del proyecto viven en `pruebas/cuentas-firebase.local.json` (ignorado). `pruebas/cuentas-de-prueba.json` solo tiene valores ficticios.

## Comandos

| Para | Comando |
| --- | --- |
| Instalar | `npm install` |
| Abrir en Expo Go | `npx expo start` |
| Comprobar tipos | `npm run tipos` |
| Pruebas de lógica y contraste | `npm test` |
| Pruebas de reglas (Java + Firebase CLI) | `npm run test:reglas` |
| Cargar contenido de muestra en Firebase | `npm run cargar-muestras` |
| Regenerar brief y brand board | `npm run brand-board` |

Antes de cada commit: `npm run tipos` y `npm test` sin errores.

## Carpetas

```text
src/app/         Pantallas (Expo Router). (tabs)/ = Agenda, Retos, Mapa, Más
src/components/  Componentes de DESIGN.md
src/tema/        Tokens: colores, espacio, texto, medidas, movimiento
src/datos/       Repositorio: modo demostración y Firebase
src/estado/      Sesión, reloj y lecturas
src/logica/      Reglas sin interfaz (se prueban con node --test)
pruebas/         Pruebas automáticas
docs/            Cliente, PRD, historias, specs, diseño, IA y capturas
.claude/         Skills y hooks del proyecto
```

## Commits

- En español, con prefijo: `docs:`, `feat:`, `fix:`, `test:`, `chore:`. El nombre dice qué hace.
- Un commit por historia o por cambio con sentido propio. Nunca mezcles la spec con su código.
