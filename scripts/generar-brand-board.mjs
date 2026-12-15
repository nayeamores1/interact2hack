// Genera docs/diseno/brief-y-brand-board.html en UN SOLO ARCHIVO: el brief
// (scripts/contenido/brief.md), fuentes, logo, Nooby, referencias y anime.js van
// incrustados. Los valores salen de src/tema/tokens.ts.
// Uso: npm run brand-board
import { readFileSync, writeFileSync } from 'node:fs';
import { colores, escala, espacio, fuentes, movimiento } from '../src/tema/tokens.ts';
import { contraste, paresDeTexto } from '../src/logica/contraste.ts';

const raiz = new URL('../', import.meta.url);
const leer = (ruta) => readFileSync(new URL(ruta, raiz));
const datos = (ruta, tipo) => `data:${tipo};base64,${leer(ruta).toString('base64')}`;

const logo = datos('docs/diseno/marca/logo-i2h-v2.png', 'image/png');
const logoVolumen = datos('docs/diseno/marca/logo.png', 'image/png');
const nooby = datos('docs/diseno/marca/nooby.png', 'image/png');
const noobyIcono = datos('docs/diseno/marca/nooby-icon.png', 'image/png');
const institucional = datos('docs/diseno/marca/iconosusfq.png', 'image/png');
const referencias = [
  ['07-composicion-cooperhewitt.png', 'Cooper Hewitt · Design at Home Activity Book, portada', 'Se toma: contraste de escala y geometría. No se copian marcas ni composición.'],
  ['08-timeline-blender.png', 'Manual de Blender 3.6 · Timeline', 'Se toma: marcas de tiempo y secuencia para la agenda. No se replica un editor.'],
  ['09-color-p5js.png', 'p5.js · ejemplo «Color», Processing Foundation y colaboradores', 'Se toma: actitud de experimentar con controles claros. No se copia código.'],
].map(([archivo, fuente, uso]) => ({ src: datos(`docs/diseno/referencias/${archivo}`, 'image/png'), fuente, uso }));

const caras = Object.values(fuentes)
  .map((nombre) => `@font-face{font-family:'${nombre}';src:url(${datos(`assets/fuentes/${nombre}.ttf`, 'font/ttf')}) format('truetype');font-display:block}`)
  .join('\n');

const anime = leer('node_modules/animejs/dist/bundles/anime.umd.min.js').toString('utf8');
const licenciaAnime = leer('node_modules/animejs/LICENSE.md').toString('utf8');
const licencias = [leer('assets/fuentes/OFL-BigShoulders.txt'), leer('assets/fuentes/OFL-Sora.txt')].map(String);

const escapar = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Markdown mínimo del brief: títulos, párrafos, listas, tablas, negrita, código y enlaces. */
function enLinea(t) {
  return escapar(t)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}
function markdown(texto) {
  const salida = [];
  const lineas = texto.replace(/\r\n/g, '\n').split('\n');
  for (let i = 0; i < lineas.length; i++) {
    const l = lineas[i];
    if (!l.trim()) continue;
    if (l.startsWith('# ')) continue; // el título va en la cabecera
    if (l.startsWith('## ')) salida.push(`<h3 class="t-pieza">${enLinea(l.slice(3))}</h3>`);
    else if (l.startsWith('- ')) {
      const items = [];
      while (i < lineas.length && lineas[i].startsWith('- ')) items.push(`<li>${enLinea(lineas[i++].slice(2))}</li>`);
      i--;
      salida.push(`<ul>${items.join('')}</ul>`);
    } else if (l.startsWith('|')) {
      const filas = [];
      while (i < lineas.length && lineas[i].startsWith('|')) filas.push(lineas[i++]);
      i--;
      const celdas = (f) => f.slice(1, -1).split('|').map((c) => enLinea(c.trim()));
      const [cab, , ...cuerpo] = filas;
      salida.push(`<div class="tabla"><table><thead><tr>${celdas(cab).map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${cuerpo.map((f) => `<tr>${celdas(f).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else salida.push(`<p>${enLinea(l)}</p>`);
  }
  return salida.join('\n');
}
const brief = markdown(leer('scripts/contenido/brief.md').toString('utf8'));
const variables = Object.entries(colores).map(([k, v]) => `--${k}:${v}`).join(';');
const pasos = Object.entries(espacio).map(([k, v]) => `--${k}:${v}px`).join(';');

const clasesTexto = Object.entries(escala)
  .map(([n, v]) => `.t-${n}{font-family:'${fuentes[v.fuente]}';font-size:${v.tamano}px;line-height:${v.linea}px;letter-spacing:${v.espaciado}px;${v.mayusculas ? 'text-transform:uppercase;' : ''}margin:0;font-weight:400}`)
  .join('\n');

const usos = {
  fondo: 'Fondo de todo', tinta: 'Texto sobre morado y lima', texto: 'Texto principal', textoSuave: 'Texto secundario',
  morado: 'Marca, acción y enlaces', moradoProfundo: 'Bloques puntuales. Nunca texto', lima: '«Ahora», activo y éxito',
  borde: 'Separadores', moradoVelo: 'Fondo de fila', error: 'Error explicado', aviso: 'Aviso y urgente',
  superficie: 'Tarjetas y campos', elevada: 'Selección', bordeControl: 'Borde de controles', moradoPresionado: 'Acción presionada',
};
const delEquipo = ['superficie', 'elevada', 'bordeControl', 'moradoPresionado'];
const muestras = Object.entries(colores)
  .map(([k, v]) => `<div class="muestra"><div class="pintura" style="background:${v}"></div><div class="ficha"><b>${k}</b><code>${v}</code><span>${usos[k]}</span><span class="origen">${delEquipo.includes(k) ? 'Añadido del equipo' : 'Brand board oficial'}</span></div></div>`)
  .join('');

const filas = paresDeTexto
  .map(([a, b]) => `<tr><td><span class="par" style="color:${colores[a]};background:${colores[b]}">Aa Interact</span></td><td>${a} sobre ${b}</td><td>${contraste(colores[a], colores[b]).toFixed(2).replace('.', ',')}:1</td></tr>`)
  .join('');

const tipos = Object.entries(escala)
  .map(([n, v]) => `<div class="tipo"><span class="t-nota suave">${n} · ${v.tamano}/${v.linea}</span><p class="t-${n}">${n === 'hora' ? '10:30' : 'Crea, juega, programa'}</p></div>`)
  .join('');

const etiqueta = (t, c = '') => `<span class="etiqueta t-etiqueta ${c}">${t}</span>`;
const boton = (t, c = '') => `<span class="boton t-boton ${c}">${t}</span>`;
const clip = (hora, fin, titulo, lugar, estado) => {
  const e = { ahora: etiqueta('● Ahora', 'ahora'), despues: etiqueta('Después'), fin: etiqueta('Finalizada') }[estado];
  return `<div class="clip ${estado}"><div class="regla"><span class="t-hora">${hora}</span><span class="t-nota suave">${fin}</span><i></i></div><div class="cuerpo"><div class="etiquetas">${e}${etiqueta('Muestra')}</div><p class="t-destacado">${titulo}</p><p class="t-nota suave">${lugar}</p><span class="enlace t-boton">Ver en el mapa</span></div></div>`;
};
const pieza = (clase, folio, nombre, signo, titulo, resumen) =>
  `<div class="pieza ${clase}"><div class="cab"><span class="t-etiqueta morado">${folio} · ${nombre}</span><span class="t-pieza morado" aria-hidden="true">${signo}</span></div><p class="t-pieza">${titulo}</p><p class="t-nota suave">${resumen}</p>${etiqueta('Muestra')}</div>`;
const cruce = '<div class="aviso-caja t-nota">! Cruce de horario con «Taller de interacción», de 10:30 a 11:00. Puedes mantener ambas.</div>';
const clipRuta = (extra) => clip('10:00', '11:00', 'Presentación de retos', 'Calderón de la Barca', 'ahora')
  .replace(`${etiqueta('Muestra')}</div>`, `${etiqueta('Muestra')}${etiqueta('✓ En mi ruta', 'exito')}</div>`)
  .replace('<span class="enlace t-boton">Ver en el mapa</span>', `${extra}${boton('Quitar de mi ruta')}<span class="enlace t-boton">Ver en el mapa</span>`);
const retirada = `<div class="pieza retirada">${etiqueta('Actividad retirada', 'urgente')}<p class="t-destacado">Charla de muestra</p><p class="t-nota suave">Ya no está en la agenda publicada.</p>${boton('Quitar de mi ruta')}</div>`;
const piezas = [
  pieza('diseno', '01', 'Diseño', '╱╱', 'Diseñar para el campus', 'Banda lateral y diagonal.'),
  pieza('programacion', '02', 'Programación', '&lt;/&gt;', 'Código con propósito', 'Margen técnico y signo de código.'),
  pieza('videojuegos', '03', 'Videojuegos', '▚▞', 'Jugar para aprender', 'Borde doble y píxeles.'),
].join('');
const barra = (activa) => `<div class="barra">${['Agenda', 'Retos', 'Mapa', 'Más'].map((n) => `<span class="t-boton ${n === activa ? 'activa' : ''}"><i></i>${n}</span>`).join('')}</div>`;
const telefono = (nombre, contenido, activa) =>
  `<figure><div class="telefono"><div class="pantalla">${contenido}</div>${activa ? barra(activa) : ''}</div><figcaption class="t-nota suave">${nombre}</figcaption></figure>`;
const cabecera = (sobre, titulo) => `<p class="t-etiqueta morado">${sobre}</p><p class="t-granTitulo">${titulo}</p>`;

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Interact2Hack · Brief y brand board · Modo Crear</title>
<style>
${caras}
:root{${variables};${pasos}}
*{box-sizing:border-box}
body{margin:0;background:var(--fondo);color:var(--texto);font-family:'${fuentes.cuerpo}',system-ui,sans-serif;font-size:16px;line-height:24px}
${clasesTexto}
main{max-width:1120px;margin:0 auto;padding:var(--l)}
section{padding:var(--xxxl) 0;border-top:1px solid var(--borde)}
h2{margin:0 0 var(--xl)}
p{margin:0}
img{max-width:100%;height:auto}
.suave{color:var(--textoSuave)}.morado{color:var(--morado)}
.rejilla{display:grid;gap:var(--l);grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}
.caja{background:var(--superficie);border:1px solid var(--borde);padding:var(--l);display:flex;flex-direction:column;gap:var(--m);align-items:flex-start}
header{padding:var(--xxxl) 0;display:grid;gap:var(--xl);grid-template-columns:repeat(auto-fit,minmax(290px,1fr));align-items:center}
header .intro{display:flex;flex-direction:column;gap:var(--l)}
.portal{position:relative;width:266px;height:266px;margin:0 auto;display:grid;place-items:center;border:1px solid var(--morado);border-radius:999px;background:var(--moradoVelo)}
.portal img{width:240px}
.muestra{border:1px solid var(--borde);background:var(--superficie)}
.pintura{height:88px;border-bottom:1px solid var(--borde)}
.ficha{padding:var(--m);display:flex;flex-direction:column;font-size:13px;line-height:19px}
.origen{color:var(--morado);font-size:12px}
.tabla{overflow-x:auto;margin-top:var(--xl)}
table{border-collapse:collapse;width:100%;font-size:13px}
td,th{border-bottom:1px solid var(--borde);padding:var(--s) var(--m);text-align:left}
.par{display:inline-block;padding:var(--xs) var(--m);font-size:16px}
.tipo{padding:var(--m) 0;border-bottom:1px solid var(--borde)}
.boton{min-height:52px;padding:var(--m) var(--l);display:inline-flex;align-items:center;justify-content:center;border:2px solid var(--bordeControl);align-self:stretch}
.boton.principal{background:var(--morado);border-color:var(--morado);color:var(--tinta)}
.boton.apagado{background:var(--superficie);border-color:var(--borde);color:var(--textoSuave)}
.boton.peligro{border-color:var(--error);color:var(--error)}
button.boton{background:transparent;color:var(--texto);cursor:pointer;align-self:center}
button.boton:hover{background:var(--elevada)}
button:focus-visible{outline:3px solid var(--moradoPresionado);outline-offset:4px}
.enlace{color:var(--morado);text-decoration:underline;display:inline-block;padding:var(--s) 0}
.campo{align-self:stretch;min-height:52px;border:1px solid var(--bordeControl);background:var(--superficie);padding:var(--m);color:var(--textoSuave)}
.campo.mal{border:2px solid var(--error)}
.etiquetas{display:flex;flex-wrap:wrap;gap:var(--s)}
.etiqueta{border:1px solid var(--bordeControl);color:var(--textoSuave);padding:var(--xs) var(--s);display:inline-block}
.etiqueta.ahora{background:var(--lima);border-color:var(--lima);color:var(--tinta)}
.etiqueta.urgente{border-color:var(--aviso);color:var(--aviso)}
.etiqueta.exito{border-color:var(--lima);color:var(--lima)}
.clip{display:flex;gap:var(--m);align-self:stretch}
.regla{width:66px;display:flex;flex-direction:column;gap:var(--xs)}
.regla i{flex:1;width:2px;background:var(--borde)}
.clip .cuerpo{flex:1;background:var(--superficie);border:1px solid var(--borde);border-left:14px double var(--borde);padding:var(--m);display:flex;flex-direction:column;gap:var(--s);align-items:flex-start}
.clip.ahora .cuerpo{background:var(--elevada);border:2px solid var(--lima);border-left:14px double var(--lima)}
.clip.ahora .t-hora,.clip.ahora .regla i{color:var(--lima)}
.clip.ahora .regla i{background:var(--lima)}
.pieza{align-self:stretch;background:var(--superficie);border:1px solid var(--borde);padding:var(--l);display:flex;flex-direction:column;gap:var(--s);align-items:flex-start}
.pieza .cab{align-self:stretch;display:flex;justify-content:space-between}
.pieza.diseno{border-left:12px solid var(--moradoProfundo)}
.pieza.programacion{margin-left:var(--l);border-left:5px solid var(--morado)}
.pieza.videojuegos{border:2px solid var(--morado);box-shadow:8px 8px 0 var(--moradoProfundo);margin:0 var(--s) var(--s) 0}
.urgente-caja{border-left:6px solid var(--aviso)}
.aviso-caja{align-self:stretch;border-left:4px solid var(--aviso);background:var(--superficie);color:var(--aviso);padding:var(--m)}
.pieza.retirada{border-color:var(--aviso)}
.punto{width:36px;height:36px;border-radius:999px;border:2px solid var(--morado);display:inline-grid;place-items:center}
.punto.activo{background:var(--lima);border-color:var(--lima);color:var(--tinta)}
.plano{align-self:stretch;display:grid;grid-template-columns:1fr 1fr;gap:var(--m);border:1px dashed var(--bordeControl);padding:var(--m)}
.plano div{background:var(--elevada);min-height:92px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s);font-size:13px;text-align:center}
.plano div:last-child{grid-column:1/-1}
.telefonos{display:flex;gap:var(--xl);flex-wrap:wrap;justify-content:center}
figure{margin:0;width:320px;max-width:100%;display:flex;flex-direction:column;gap:var(--s)}
.telefono{height:660px;border:1px solid var(--bordeControl);display:flex;flex-direction:column;background:var(--fondo)}
.pantalla{flex:1;overflow:auto;padding:var(--l);display:flex;flex-direction:column;gap:var(--m)}
.pantalla>*{flex-shrink:0}
.pantalla.centro,.centro{align-items:center;text-align:center}
.barra{display:flex;background:var(--tinta);border-top:1px solid var(--borde)}
.barra span{flex:1;min-height:68px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s);color:var(--textoSuave)}
.barra i{width:8px;height:8px;border-radius:999px;border:1px solid var(--bordeControl)}
.barra .activa{color:var(--lima)}.barra .activa i{width:24px;background:var(--lima);border-color:var(--lima)}
.pista{position:relative;align-self:stretch;display:flex;flex-direction:column;gap:var(--l)}
.cabezal{position:absolute;left:0;right:0;top:0;height:2px;background:var(--lima)}
.referencia img{width:100%;height:190px;object-fit:contain;background:var(--tinta)}
.logos{display:flex;flex-wrap:wrap;gap:var(--xl);align-items:center}
details{margin-top:var(--l)}summary{min-height:48px;cursor:pointer}
pre{white-space:pre-wrap;font-size:12px;color:var(--textoSuave)}
ul{margin:0;padding-left:var(--xl)}
</style>
</head>
<body>
<main>
<header>
  <div class="intro">
    <img src="${logo}" alt="Interact2Hack" width="330">
    <p class="t-etiqueta morado">Brief y brand board · Proyecto final</p>
    <h1 class="t-granTitulo">Modo Crear sobre Señal Neón</h1>
    <p class="suave">Los colores, fuentes y esquinas rectas del evento. La mesa de edición del equipo: clips, tiempo, código y juego.</p>
    <p class="t-nota suave">Nayeli Amores y Nahim Escudero. Los valores se generan desde <code>src/tema/tokens.ts</code>.</p>
  </div>
  <div class="centro">
    <div class="portal"><img class="nooby-entra" src="${nooby}" alt="Nooby, la mascota original"></div>
    <p style="margin-top:var(--l)"><button type="button" class="boton t-boton" id="repetir">Repetir entrada</button></p>
  </div>
</header>

<section id="brief"><h2 class="t-titulo">Brief</h2><div class="caja brief">${brief}</div></section>

<section><h2 class="t-titulo">Principios</h2><div class="rejilla">
${[['El negro manda', 'Toda pantalla parte de negro.'], ['Una señal morada', 'Un solo bloque morado sólido por vista.'], ['El lima es escaso', 'Marca lo que pasa ahora y lo activo.'], ['Mesa de edición', 'Agenda como secuencia. Cada disciplina con su forma.'], ['Se entiende sin color', 'Todo estado lleva palabras.'], ['Honesto', 'Lo no confirmado se rotula.']].map(([t, d]) => `<div class="caja"><p class="t-pieza">${t}</p><p class="suave">${d}</p></div>`).join('')}
</div></section>

<section><h2 class="t-titulo">Marca</h2><div class="rejilla">
  <div class="caja"><p class="t-etiqueta morado">Logo en la app</p><img src="${logo}" alt="Logo plano de Interact2Hack" width="260"><p class="t-nota suave">Sobre negro, sin placa. Mínimo 96 de ancho. Margen libre igual a la altura del «2».</p></div>
  <div class="caja"><p class="t-etiqueta morado">Variante volumétrica</p><img src="${logoVolumen}" alt="Logo volumétrico de Interact2Hack" width="260"><p class="t-nota suave">Original conservado. No se usa en la interfaz.</p></div>
  <div class="caja"><p class="t-etiqueta morado">Nooby original</p><img src="${nooby}" alt="Nooby completo" width="200"><p class="t-nota suave">Sin adaptar: no se redibuja, recorta, recolorea ni deforma. Solo cambia su tamaño.</p></div>
  <div class="caja"><p class="t-etiqueta morado">Ícono de Nooby e instituciones</p><img src="${noobyIcono}" alt="Ícono de Nooby" width="120"><img src="${institucional}" alt="Marcas institucionales USFQ" width="220"><p class="t-nota suave">Originales conservados.</p></div>
</div></section>

<section><h2 class="t-titulo">Color</h2><div class="rejilla">${muestras}</div>
<div class="tabla"><table><thead><tr><th>Muestra</th><th>Par</th><th>Contraste</th></tr></thead><tbody>${filas}</tbody></table></div></section>

<section><h2 class="t-titulo">Tipografía</h2><p class="suave">Big Shoulders Display para títulos y horas. Sora para leer. Ambas incrustadas, licencia OFL.</p>${tipos}</section>

<section><h2 class="t-titulo">Espacio, forma y toque</h2>
<div class="etiquetas">${Object.entries(espacio).map(([k, v]) => etiqueta(`${k} ${v}`)).join('')}</div>
<ul style="margin-top:var(--l)"><li>Margen de pantalla: 16.</li><li>Esquinas rectas. Solo son redondos números, indicadores y el portal.</li><li>Toque mínimo 48. Botón 52. Barra 68.</li><li>Sin sombras difusas.</li></ul></section>

<section><h2 class="t-titulo">Componentes</h2><div class="rejilla">
  <div class="caja"><p class="t-etiqueta morado">Boton</p>${boton('Entrar', 'principal')}${boton('Crear cuenta')}${boton('Borrar', 'peligro')}${boton('Continuar con Google · Pendiente', 'apagado')}<span class="enlace t-boton">Olvidé mi contraseña</span></div>
  <div class="caja"><p class="t-etiqueta morado">CampoTexto</p><span class="t-etiqueta">Correo</span><div class="campo">nombre@dominio.com</div><span class="t-etiqueta">Contraseña</span><div class="campo mal">••••</div><p class="t-nota" style="color:var(--error)">✕ La contraseña necesita 8 caracteres o más.</p></div>
  <div class="caja"><p class="t-etiqueta morado">ClipAgenda</p>${clip('09:00', '10:00', 'Bienvenida', 'Calderón de la Barca', 'fin')}${clip('10:00', '11:00', 'Presentación de retos', 'Calderón de la Barca', 'ahora')}</div>
  <div class="caja"><p class="t-etiqueta morado">MiRuta</p>${clipRuta(cruce)}${retirada}</div>
  <div class="caja"><p class="t-etiqueta morado">PiezaReto</p>${piezas}</div>
  <div class="caja"><p class="t-etiqueta morado">TarjetaAnuncio</p><div class="pieza urgente-caja">${etiqueta('! Urgente', 'urgente')}<p class="t-pieza">Los retos están por empezar</p><p class="t-nota suave">19 feb · 09:45</p><p>Anuncio de muestra.</p></div><div class="pieza">${etiqueta('Aviso')}<p class="t-pieza">Te damos la bienvenida</p><p class="t-nota suave">19 feb · 08:30</p></div></div>
  <div class="caja"><p class="t-etiqueta morado">TarjetaAliado</p><div class="pieza"><div class="etiquetas">${etiqueta('Auspiciante')}${etiqueta('Muestra')}</div><p class="t-pieza">Auspiciante de muestra</p><p class="t-nota suave">Sin niveles mientras no se confirmen.</p></div><div class="pieza"><div class="etiquetas">${etiqueta('Mentor')}${etiqueta('Muestra')}</div><p class="t-pieza">Mentoría de muestra</p><p class="t-destacado morado">Diseño de interacción</p><p class="t-nota suave">Contacto solo con autorización.</p></div></div>
  <div class="caja"><p class="t-etiqueta morado">PuntoMapa</p><div class="plano"><div><span class="punto">1</span>Casa Blanca</div><div><span class="punto">2</span>Salón Azul</div><div><span class="punto activo">3</span>Calderón de la Barca</div></div><p class="t-nota suave">Esquema ilustrativo: no es un plano oficial.</p></div>
  <div class="caja"><p class="t-etiqueta morado">EstadoPantalla</p><p class="t-destacado">Cargando…</p><img src="${nooby}" alt="" width="96"><p class="suave">Todavía no hay anuncios.</p><p class="t-titulo" style="color:var(--error)">✕ Algo falló</p><p class="suave">Revisa tu conexión y reintenta.</p>${boton('Reintentar')}</div>
</div></section>

<section><h2 class="t-titulo">Movimiento</h2><div class="rejilla">
  <div class="caja"><p class="t-etiqueta morado">Reglas</p><ul><li>Nooby: ${movimiento.nooby} ms, escala ${String(movimiento.noobyEscalaInicial).replace('.', ',')} → ${String(movimiento.noobyEscalaRebote).replace('.', ',')} → 1, igual en ambos ejes.</li><li>Contenido: ${movimiento.entrada} ms, escalonado ${movimiento.escalonado} ms.</li><li>Curva cubic-bezier(${movimiento.curva.join(', ')}).</li><li>Con «reducir movimiento», todo queda quieto y completo.</li><li>Sin destellos ni bucles. Nunca retrasa el acceso.</li></ul><p class="t-nota suave">Aquí se anima con anime.js. En la app, con react-native-reanimated y los mismos valores.</p></div>
  <div class="caja"><p class="t-etiqueta morado">Línea de tiempo</p><div class="pista" id="pista"><div class="cabezal" aria-hidden="true"></div>${clip('10:00', '11:00', 'Presentación de retos', 'Calderón de la Barca', 'ahora')}${clip('15:00', '', 'Mentorías', 'Salón Azul', 'despues')}</div><button type="button" class="boton t-boton" id="reproducir">Reproducir secuencia</button></div>
</div></section>

<section><h2 class="t-titulo">Maquetas</h2><div class="telefonos">
${telefono('Splash', `<div class="centro" style="margin:auto;display:flex;flex-direction:column;gap:var(--xl);align-items:center"><img src="${logo}" alt="Interact2Hack" width="230"><div class="portal" style="width:230px;height:230px"><img src="${nooby}" alt="Nooby" style="width:208px"></div><p class="t-titulo">Tu próxima idea está por salir.</p><p class="t-etiqueta suave">Toca para entrar</p></div>`)}
${telefono('Ingresar', `<div class="centro"><img src="${logo}" alt="Interact2Hack" width="180"></div><p class="t-granTitulo">Entra a crear</p><span class="t-etiqueta">Correo</span><div class="campo"></div><span class="t-etiqueta">Contraseña</span><div class="campo"></div>${boton('Entrar', 'principal')}${boton('Crear cuenta')}${boton('Continuar con Google · Pendiente', 'apagado')}<span class="enlace t-boton">Política de privacidad</span>`)}
${telefono('Agenda', `${cabecera('Elige los momentos que quieres vivir', 'Agenda')}<div class="etiquetas">${etiqueta('● Viernes 19', 'exito')}${etiqueta('Sábado 20')}${etiqueta('Domingo 21')}</div>${clip('09:00', '10:00', 'Bienvenida', 'Calderón de la Barca', 'fin')}${clip('10:00', '11:00', 'Presentación de retos', 'Calderón de la Barca', 'ahora')}`, 'Agenda')}
${telefono('Mi ruta', `${cabecera('Tu secuencia de momentos', 'Mi ruta')}<div class="etiquetas">${etiqueta('Toda la agenda')}${etiqueta('● Mi ruta · 2', 'exito')}</div><div class="aviso-caja t-nota">! Guardar no reserva cupo, no inscribe y no acredita asistencia.</div><p class="t-titulo">Viernes 19</p>${clipRuta(cruce)}`, 'Agenda')}
${telefono('Retos', `${cabecera('Tres formas de crear', 'Retos')}<p class="t-nota suave">Categorías de la edición anterior, por confirmar.</p>${piezas}`, 'Retos')}
${telefono('Mapa', `${cabecera('Campus Cumbayá · USFQ', 'Mapa')}<div class="plano"><div><span class="punto">1</span>Casa Blanca</div><div><span class="punto">2</span>Salón Azul</div><div><span class="punto activo">3</span>Calderón de la Barca</div></div><p class="t-nota suave">Esquema ilustrativo: no es un plano oficial.</p><div class="pieza"><p class="t-destacado" style="color:var(--lima)">3. Calderón de la Barca · Elegida</p>${etiqueta('Por confirmar', 'urgente')}</div>`, 'Mapa')}
</div></section>

<section><h2 class="t-titulo">Mi ruta · propuesta del equipo</h2><div class="caja"><p>Guardar momentos y ver cruces. Vive dentro de Agenda. No la pidió el cliente. El equipo autorizó programarla; falta registrar la confirmación del docente.</p><ul><li>Cruce: inicio A &lt; fin B e inicio B &lt; fin A. Las contiguas no se cruzan.</li><li>Sin hora de fin: «Horario incompleto». No se inventan horas.</li><li>Guardar no reserva, no inscribe y no acredita asistencia.</li></ul></div></section>

<section><h2 class="t-titulo">Referencias</h2><div class="rejilla">${referencias.map((r) => `<div class="caja referencia"><img src="${r.src}" alt="${escapar(r.fuente)}"><p class="t-destacado">${r.fuente}</p><p class="t-nota suave">${r.uso}</p></div>`).join('')}</div></section>

<section><h2 class="t-titulo">Voz · Sí y no</h2><div class="rejilla">
  <div class="caja"><p class="t-pieza" style="color:var(--lima)">✓ Sí</p><ul><li>Tuteo, frases cortas, verbo primero.</li><li>«Tu próxima idea está por salir.»</li><li>Un bloque morado por vista.</li><li>Rotular las muestras.</li></ul></div>
  <div class="caja"><p class="t-pieza" style="color:var(--error)">✕ No</p><ul><li>Lima como fondo grande.</li><li>Blanco sobre morado neón o lima.</li><li>Deformar el logo o a Nooby.</li><li>Presentar horarios inventados como oficiales.</li></ul></div>
</div>
<details><summary class="t-boton">Licencias incrustadas</summary><pre>${escapar(`anime.js 5.0.0\n\n${licenciaAnime}\n\n${licencias.join('\n\n')}`)}</pre></details>
</section>
</main>
<script>${anime}</script>
<script>
(function () {
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var curva = anime.cubicBezier(${movimiento.curva.join(', ')});
  var t = ${movimiento.nooby};
  function entrada() {
    if (quieto) return;
    anime.animate('.nooby-entra', {
      opacity: { from: 0, to: 1, duration: t * 0.18, ease: 'linear' },
      translateY: { from: ${movimiento.noobyDesplazamiento}, to: 0, duration: t * 0.72, ease: curva },
      scale: [
        { from: ${movimiento.noobyEscalaInicial}, to: ${movimiento.noobyEscalaRebote}, duration: t * 0.72, ease: curva },
        { to: 1, duration: t * 0.28, ease: curva }
      ]
    });
  }
  function secuencia() {
    if (quieto) return;
    anime.animate('#pista .clip', {
      opacity: { from: 0, to: 1 },
      translateY: { from: 16, to: 0 },
      duration: ${movimiento.entrada},
      delay: anime.stagger(${movimiento.escalonado}),
      ease: curva
    });
    var pista = document.getElementById('pista');
    anime.animate('#pista .cabezal', { translateY: { from: 0, to: pista.offsetHeight }, duration: 1600, ease: 'linear' });
  }
  document.getElementById('repetir').addEventListener('click', entrada);
  document.getElementById('reproducir').addEventListener('click', secuencia);
  entrada();
})();
</script>
</body>
</html>
`;

writeFileSync(new URL('docs/diseno/brief-y-brand-board.html', raiz), html);
console.log(`brief-y-brand-board.html: ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`);
