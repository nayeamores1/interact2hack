# CLAUDE.md

@AGENTS.md

## Solo para Claude Code

- Skills del proyecto en `.claude/skills/`:
  - `nueva-historia`: abre una historia y su spec antes de programar.
  - `revisar-diseno`: revisa una pantalla contra DESIGN.md y los tokens.
- Hooks en `.claude/settings.json`:
  - `proteger-secretos`: bloquea leer o escribir `.env` y `*.local.json`.
  - `revisar-tokens`: tras editar `src/app/` o `src/components/`, avisa si aparece un color, espacio o tamaño fijo.
- Para ver la app en el navegador del escritorio usa la configuración `web` de `.claude/launch.json`.
