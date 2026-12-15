---
name: revisar-diseno
description: Revisa una pantalla o componente de Interact2Hack contra DESIGN.md y los tokens de src/tema antes de darla por terminada.
---

# Revisar diseño

Lee `DESIGN.md` y `src/tema/tokens.ts`. Para la pantalla indicada, comprueba y reporta cada punto como ✓ o ✕ con archivo y línea:

1. **Tokens.** Ningún color, espacio, tamaño de letra o radio fijo. Todo sale de `src/tema/` con los nombres de DESIGN.md.
2. **Una señal morada por vista.** Un solo botón o bloque morado sólido.
3. **Lima escaso.** Solo «Ahora», pestaña activa o éxito.
4. **Estados.** Cargando, vacío con Nooby y error con «Reintentar» (vía `Lista` o `EstadoPantalla`).
5. **Voz.** Tuteo, frases cortas, verbo primero; textos de DESIGN.md §6 cuando existan.
6. **Muestras rotuladas.** Todo dato de `muestra.ts` muestra la etiqueta «Muestra».
7. **Accesibilidad.** Controles de 48 o más con `accessibilityRole` y etiqueta; estados con palabras, no solo color; contraste ≥ 4,5:1 (`npm test` lo comprueba para los pares de tokens).
8. **Marca.** Logo y Nooby originales, sin deformar.

Corrige lo que falle o anótalo en «Pendientes» de DESIGN.md si depende del cliente.
