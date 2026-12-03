# Interact2Hack · Avance 3

Guía móvil del evento: agenda, Mi ruta, retos, mapa, avisos y fichas. Hecha con Expo SDK 58.

## Equipo

| Integrante | Qué hizo en este avance |
| --- | --- |
| Nayeli Amores | _Por completar por el equipo_ |
| Nahim Escudero | _Por completar por el equipo_ |

## Probarlo en el teléfono

Necesitas Node 24 y la app **Expo Go** (compatible con SDK 58).

```powershell
npm install
```

```powershell
npx expo start
```

Escanea el código QR. El teléfono y la computadora deben estar en la misma red.
Con un emulador de Android abierto, pulsa `a`.

**Sin Firebase configurado, la app arranca en modo demostración.** Los datos se guardan solo en el equipo. La pantalla de ingreso ofrece entrar como administrador de muestra.

Para usar Firebase, sigue la [guía](docs/firebase.md). Incluye cómo compartir el proyecto entre las dos personas del equipo.

## Estado

| Sección | Estado |
| --- | --- |
| Splash con logo y Nooby | Lista |
| Crear cuenta, ingresar y recuperar con correo | Lista |
| Ingreso con Google | **Pendiente.** Expo Go no lo permite de forma nativa |
| Agenda | Lista, con contenido de muestra |
| Retos y detalle | Listos, con categorías provisionales |
| Mapa | Esquema de sedes. Falta el plano oficial |
| Anuncios, auspiciantes y mentores | Listos, con contenido de muestra |
| Perfil | Listo |
| Privacidad | Borrador. Falta aprobación de la universidad |
| Administración y total de cuentas | Lista |
| Reglas de seguridad | Probadas en emuladores |
| Proyecto de Firebase real | **Falta crearlo** |
| Mi ruta (propuesta del equipo) | Lista, dentro de Agenda. Falta registrar la confirmación del docente |

El alcance por niveles está en el [PRD](docs/prd/interact2hack.md#6-alcance-del-mvp).

## Pruebas

```powershell
npm run tipos
```

```powershell
npm test
```

```powershell
npm run test:reglas
```

La última necesita Java y Firebase CLI. Resultados y límites en [VERIFICACION.md](docs/diseno/VERIFICACION.md).

## Documentos

| Documento | Contenido |
| --- | --- |
| [Respuestas del cliente](docs/cliente/respuestas.md) | La fuente |
| [PRD](docs/prd/interact2hack.md) | Producto y MVP |
| [Preguntas](docs/preguntas.md) | Abiertas, con prioridad y responsable |
| [Specs](docs/specs/) | Criterios por función |
| [DESIGN.md](DESIGN.md) | Sistema de diseño |
| [Brief](docs/diseno/BRIEF.md) | Concepto y referencias |
| [Brand board](docs/diseno/brand-board.html) | Vista del sistema |
| [Firebase](docs/firebase.md) | Crear, compartir y probar |

## Brand board

Es **un solo archivo** HTML con todo incrustado. Descárgalo y ábrelo con doble clic.

```powershell
Start-Process .\docs\diseno\brand-board.html
```

Se genera desde los mismos valores que usa la app:

```powershell
npm run brand-board
```

## Carpetas

```text
src/app/         Pantallas
src/components/  Componentes
src/tema/        Colores, fuentes y medidas
src/datos/       Modo demostración y Firebase
src/logica/      Reglas sin interfaz
pruebas/         Pruebas
assets/          Fuentes, logo y Nooby
docs/            Documentos
```

## Cambios frente al Avance 2

- Vuelven la paleta, las fuentes y las esquinas rectas de «Señal Neón». Se mantiene «Modo Crear».
- El brand board pasa a ser un solo archivo.
- PRD y README más cortos. MVP en tres niveles y preguntas priorizadas.
- Aparece la app, incluida Mi ruta.

## Uso de IA

| Avance | Herramienta | Para qué |
| --- | --- | --- |
| 1 | Claude | Encontrar huecos y ordenar preguntas, según el PDF de esa entrega |
| 2 | Codex | Contrastar materiales, redactar documentos, explorar la identidad y construir el HTML |
| 3 | Claude Code | Proponer el plan, restaurar la paleta, reescribir documentos y specs, programar la app, Mi ruta y las reglas, generar el brand board y probar en el emulador |
| 3 | Codex | Revisar el código |

El equipo aprobó el plan del Avance 3 antes de ejecutarlo. Nooby y el logo no se generaron ni se editaron con IA.

El contenido de muestra es inventado y está rotulado. No son datos oficiales del evento.
