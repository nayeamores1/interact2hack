---
name: nueva-historia
description: Abre una historia de usuario y su spec antes de programar. Úsala cuando haya que construir o cambiar una función de la app Interact2Hack.
---

# Nueva historia

Sigue la cadena de AGENTS.md: decisión del PRD → historia → spec → código.

1. **Busca la decisión.** En `docs/prd/interact2hack.md`, encuentra la D, E o S que pide la función. Si no existe, **detente**: propón un supuesto (S) o un punto abierto (A) y pregunta al equipo. No programes lo que no está en el PRD.
2. **Escribe la historia** en el archivo de su épica en `docs/historias/` con este formato:

   ```markdown
   ### HU-XX · Título corto
   - **Como** <rol de PRD §3>, **quiero** <acción>, **para** <beneficio>.
   - **Decisión:** D# (y E#/S# si aplica).
   - **Spec:** [spec NN](../specs/NN-nombre.md)
   - **Prioridad:** nivel del MVP (PRD §6).
   ```

3. **Escribe o amplía la spec** en `docs/specs/`: datos, comportamiento y una tabla

   | # | Criterio de aceptación | Verificación | Estado |
   | --- | --- | --- | --- |

   La verificación dice exactamente cómo se comprueba: nombre de la prueba en `pruebas/`, prueba de reglas o recorrido manual con pasos.

4. **Commit solo de documentos**: `docs: especificar <función>`. Todavía sin código.
5. Programa la historia respetando DESIGN.md y los tokens. Agrega pruebas en `pruebas/` para la lógica.
6. `npm run tipos` y `npm test`. Commit `feat: <función>`.
7. Marca el estado en la tabla de la spec, añade la captura en `docs/capturas/` y registra el resultado en `docs/verificacion.md`. Commit `docs: registrar la verificación de <función>`.
