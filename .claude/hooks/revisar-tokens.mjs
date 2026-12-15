// Hook PostToolUse: tras editar una pantalla o un componente, avisa si aparece un valor
// visual fijo. Los colores, espacios y tamaños salen de src/tema/ (AGENTS.md, «Los tokens mandan»).
import { readFileSync } from 'node:fs';

let entrada = '';
process.stdin.on('data', (d) => (entrada += d)).on('end', () => {
  const { tool_input: e = {} } = JSON.parse(entrada || '{}');
  const ruta = String(e.file_path ?? '').replace(/\\/g, '/');
  if (!/src\/(app|components)\/.*\.tsx?$/.test(ruta)) return;
  let lineas;
  try {
    lineas = readFileSync(ruta, 'utf8').split(/\r?\n/);
  } catch {
    return;
  }
  const patrones = [
    [/#[0-9a-fA-F]{3,8}\b/, 'color fijo: usa colores.* de src/tema'],
    [/rgba?\(/, 'color fijo: usa colores.* de src/tema'],
    [/\b(padding|margin|gap)\w*:\s*\d+/, 'espacio fijo: usa espacio.*'],
    [/\bfontSize:\s*\d+/, 'tamaño de letra fijo: usa <Texto variante="…">'],
    [/\bborderRadius:\s*[1-9]/, 'esquina redondeada: DESIGN.md pide esquinas rectas (radio.*)'],
  ];
  const hallazgos = [];
  lineas.forEach((l, i) => {
    for (const [re, motivo] of patrones) if (re.test(l)) hallazgos.push(`${ruta}:${i + 1} ${motivo}`);
  });
  if (hallazgos.length) {
    console.error(`revisar-tokens encontró valores fuera de los tokens:\n${hallazgos.join('\n')}`);
    process.exit(2);
  }
});
