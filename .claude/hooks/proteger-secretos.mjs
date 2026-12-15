// Hook PreToolUse: impide que el agente lea, escriba o muestre la configuración de Firebase
// (.env) o las cuentas reales (*.local.json). La entrega pide que nunca pasen por el chat.
let entrada = '';
process.stdin.on('data', (d) => (entrada += d)).on('end', () => {
  const { tool_input: e = {} } = JSON.parse(entrada || '{}');
  const texto = [e.file_path, e.path, e.command, e.pattern].filter(Boolean).join(' ');
  const secreto = /(^|[\\/\s"'])\.env(?!\.example)(\.[\w.-]+)?($|[\s"'])|\.local\.json/;
  if (secreto.test(texto)) {
    console.error('Bloqueado por proteger-secretos: .env y *.local.json no pasan por el agente. Edítalos tú a mano (ver docs/firebase.md).');
    process.exit(2);
  }
});
