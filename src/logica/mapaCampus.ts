// E9: mapa 3D del campus USFQ Cumbayá con MapLibre y datos de OpenStreetMap.
// Se genera un HTML que corre dentro de un WebView (teléfono) o un iframe (web).
// D8: no usa la ubicación del teléfono.
import { colores } from '../tema/tokens';

export const campus = {
  centro: [-78.43592, -0.19689] as [number, number],
  zoom: 16.6,
  inclinacion: 60,
  giro: -20,
  /** Contorno del campus en OpenStreetMap (vía 463806835), © colaboradores de OpenStreetMap. */
  contorno: [
    [-78.437051, -0.197703], [-78.436871, -0.197921], [-78.436332, -0.198047], [-78.435732, -0.198246], [-78.435506, -0.198352],
    [-78.435354, -0.197737], [-78.435053, -0.197819], [-78.434923, -0.197287], [-78.435232, -0.197213], [-78.435141, -0.196835],
    [-78.434843, -0.196913], [-78.434774, -0.196626], [-78.434712, -0.196604], [-78.434457, -0.196645], [-78.434439, -0.196351],
    [-78.434584, -0.19632], [-78.434513, -0.196029], [-78.436033, -0.195371], [-78.437051, -0.197703],
  ] as [number, number][],
};

export const estiloMapa = 'https://tiles.openfreemap.org/styles/dark';
const maplibre = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl';

/** Lo que el mapa avisa a la app. */
export type MensajeMapa = { tipo: 'listo' } | { tipo: 'error'; detalle?: string } | { tipo: 'sede'; id: string };
/** Una sede con posición, tal como la dibuja el mapa. */
export interface PuntoSede {
  id: string;
  numero: number;
  nombre: string;
  lat: number;
  lng: number;
}
/** Lo que la app le pide al mapa. */
export type OrdenMapa =
  | { orden: 'centrar' }
  | { orden: 'vista'; modo: '2d' | '3d' }
  | { orden: 'sedes'; sedes: PuntoSede[]; elegida?: string }
  | { orden: 'elegir'; id?: string }
  /** E10: tu punto y la ruta a pie ([lng, lat]). Sin datos, se borra. */
  | { orden: 'guia'; yo?: { lat: number; lng: number }; linea?: [number, number][]; encuadrar?: boolean };

export function htmlMapaCampus(): string {
  const datos = JSON.stringify({ ...campus, estilo: estiloMapa, c: colores });
  return `<!DOCTYPE html>
<html lang="es"><head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
<link rel="stylesheet" href="${maplibre}.css" />
<style>
  html, body, #mapa { margin: 0; height: 100%; width: 100%; background: ${colores.fondo}; }
  .maplibregl-ctrl-attrib { font: 10px sans-serif; }
  .sede { display: flex; flex-direction: column; align-items: center; cursor: pointer; background: none; border: 0; padding: 0; }
  .sede b { display: flex; align-items: center; justify-content: center; width: 30px; height: 30px; font: 700 15px sans-serif;
    color: ${colores.texto}; background: ${colores.fondo}; border: 2px solid ${colores.morado}; }
  .sede span { display: none; margin-top: 4px; padding: 2px 6px; font: 600 12px sans-serif; color: ${colores.tinta}; background: ${colores.lima}; white-space: nowrap; }
  .sede.activa b { width: 40px; height: 40px; font-size: 18px; color: ${colores.tinta}; background: ${colores.lima}; border-color: ${colores.lima}; }
  .sede.activa span { display: block; }
  .sede.activa { z-index: 2; }
  .sede::after { content: ''; width: 2px; height: 14px; background: ${colores.morado}; order: -1; }
  .sede.activa::after { background: ${colores.lima}; }
  .yo { width: 18px; height: 18px; border-radius: 50%; background: ${colores.lima}; border: 3px solid ${colores.fondo}; box-shadow: 0 0 0 2px ${colores.lima}; }
</style>
</head><body>
<div id="mapa" role="application" aria-label="Mapa 3D del campus USFQ Cumbayá"></div>
<script>
  var D = ${datos};
  function avisar(m) {
    var t = JSON.stringify(m);
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(t); else window.parent.postMessage(t, '*');
  }
  var listo = false;
  window.onerror = function (m) { avisar({ tipo: 'error', detalle: String(m) }); };
  setTimeout(function () { if (!listo) avisar({ tipo: 'error', detalle: 'tiempo agotado' }); }, 15000);
</script>
<script src="${maplibre}.js" onerror="avisar({ tipo: 'error' })"></script>
<script>
  if (window.maplibregl) {
    var mapa = new maplibregl.Map({
      container: 'mapa', style: D.estilo, center: D.centro, zoom: D.zoom, pitch: D.inclinacion, bearing: D.giro,
      maxPitch: 70, minZoom: 14, maxBounds: [[D.centro[0] - 0.03, D.centro[1] - 0.03], [D.centro[0] + 0.03, D.centro[1] + 0.03]],
      attributionControl: { compact: true },
    });
    mapa.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
    mapa.on('load', function () {
      var fuente = Object.keys(mapa.getStyle().sources).find(function (k) { return mapa.getStyle().sources[k].type === 'vector'; });
      mapa.addSource('campus', { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [D.contorno] } } });
      mapa.addLayer({ id: 'campus-relleno', type: 'fill', source: 'campus', paint: { 'fill-color': D.c.morado, 'fill-opacity': 0.12 } });
      mapa.addLayer({ id: 'campus-borde', type: 'line', source: 'campus', paint: { 'line-color': D.c.lima, 'line-width': 3 } });
      if (fuente) {
        mapa.addLayer({
          id: 'edificios-3d', type: 'fill-extrusion', source: fuente, 'source-layer': 'building', minzoom: 14,
          paint: {
            'fill-extrusion-color': ['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 8], 0, D.c.moradoProfundo, 25, D.c.morado],
            'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 8],
            'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
            'fill-extrusion-opacity': 0.9,
          },
        });
      }
      listo = true;
      avisar({ tipo: 'listo' });
    });
    mapa.on('error', function (e) { if (!listo) avisar({ tipo: 'error', detalle: String(e && e.error && e.error.message) }); });
    var marcadores = {};
    function elegir(id) {
      Object.keys(marcadores).forEach(function (k) { marcadores[k].getElement().classList.toggle('activa', k === id); });
      var m = marcadores[id];
      if (m) mapa.flyTo({ center: m.getLngLat(), zoom: 17.6, pitch: D.inclinacion, bearing: D.giro });
    }
    function dibujarSedes(sedes, elegida) {
      Object.keys(marcadores).forEach(function (k) { marcadores[k].remove(); });
      marcadores = {};
      sedes.forEach(function (s) {
        var el = document.createElement('button');
        el.className = 'sede';
        el.setAttribute('aria-label', 'Sede ' + s.numero + ': ' + s.nombre);
        var b = document.createElement('b'); b.textContent = s.numero;
        var t = document.createElement('span'); t.textContent = s.nombre;
        el.appendChild(b); el.appendChild(t);
        el.addEventListener('click', function (e) { e.stopPropagation(); elegir(s.id); avisar({ tipo: 'sede', id: s.id }); });
        marcadores[s.id] = new maplibregl.Marker({ element: el, anchor: 'bottom' }).setLngLat([s.lng, s.lat]).addTo(mapa);
      });
      if (elegida) elegir(elegida);
    }
    var yo;
    function guiar(o) {
      var fuente = mapa.getSource('guia');
      var linea = o.linea || [];
      var datos = { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: linea } };
      if (fuente) fuente.setData(datos);
      else {
        mapa.addSource('guia', { type: 'geojson', data: datos });
        mapa.addLayer({ id: 'guia-borde', type: 'line', source: 'guia', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': D.c.fondo, 'line-width': 9 } });
        mapa.addLayer({ id: 'guia', type: 'line', source: 'guia', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': D.c.lima, 'line-width': 5 } });
      }
      if (!o.yo) { if (yo) { yo.remove(); yo = undefined; } return; }
      if (!yo) { var el = document.createElement('div'); el.className = 'yo'; el.setAttribute('aria-label', 'Tu ubicación'); yo = new maplibregl.Marker({ element: el }).setLngLat([o.yo.lng, o.yo.lat]).addTo(mapa); }
      else yo.setLngLat([o.yo.lng, o.yo.lat]);
      if (o.encuadrar && linea.length > 1) {
        var b = new maplibregl.LngLatBounds(linea[0], linea[0]);
        linea.forEach(function (p) { b.extend(p); });
        mapa.fitBounds(b, { padding: 60, pitch: D.inclinacion, bearing: D.giro, maxZoom: 18 });
      }
    }
    window.ordenar = function (o) {
      if (o.orden === 'guia') guiar(o);
      if (o.orden === 'sedes') dibujarSedes(o.sedes, o.elegida);
      if (o.orden === 'elegir') elegir(o.id);
      if (o.orden === 'centrar') mapa.flyTo({ center: D.centro, zoom: D.zoom, pitch: D.inclinacion, bearing: D.giro });
      if (o.orden === 'vista') mapa.easeTo({ pitch: o.modo === '3d' ? D.inclinacion : 0, bearing: o.modo === '3d' ? D.giro : 0 });
    };
    window.addEventListener('message', function (e) { try { window.ordenar(typeof e.data === 'string' ? JSON.parse(e.data) : e.data); } catch (x) {} });
  }
</script>
</body></html>`;
}
