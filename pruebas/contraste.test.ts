import { test } from 'node:test';
import assert from 'node:assert/strict';
import { colores } from '../src/tema/tokens.ts';
import { contraste, paresDeTexto } from '../src/logica/contraste.ts';

test('todos los pares de texto admitidos llegan a 4,5:1', () => {
  for (const [frente, fondo] of paresDeTexto) {
    const valor = contraste(colores[frente], colores[fondo]);
    assert.ok(valor >= 4.5, `${frente} sobre ${fondo}: ${valor.toFixed(2)}`);
  }
});

test('los bordes de control llegan a 3:1', () => {
  for (const fondo of ['fondo', 'superficie'] as const) {
    assert.ok(contraste(colores.bordeControl, colores[fondo]) >= 3, fondo);
  }
});
