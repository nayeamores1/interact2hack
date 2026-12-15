/** E10: «Cómo llegar». Cálculos sin interfaz; la ubicación nunca se guarda. */

export interface Punto {
  lat: number;
  lng: number;
}

/** Distancia en metros entre dos puntos (fórmula del haversine). */
export function distanciaMetros(a: Punto, b: Punto): number {
  const r = 6371000;
  const rad = (g: number) => (g * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * r * Math.asin(Math.sqrt(h));
}

/** Minutos a pie a 80 m por minuto, al menos 1. */
export function minutosAPie(metros: number): number {
  return Math.max(1, Math.round(metros / 80));
}

export const llegada = 20;
export const lejos = 3000;
/** Centro del campus, igual que campus.centro en mapaCampus.ts (sin importarlo, para probarlo con node). */
const centroCampus = { lat: -0.19689, lng: -78.43592 };

export function lejosDelCampus(p: Punto): boolean {
  return distanciaMetros(p, centroCampus) > lejos;
}

/** Texto de la guía según la distancia que falta. */
export function textoGuia(metros: number, nombre: string): string {
  if (metros <= llegada) return `Llegaste a ${nombre}.`;
  const m = metros < 1000 ? `${Math.round(metros / 10) * 10} m` : `${(metros / 1000).toFixed(1).replace('.', ',')} km`;
  return `A ${m} · unos ${minutosAPie(metros)} min a pie.`;
}

export function urlGoogleMaps(destino: Punto): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${destino.lat},${destino.lng}&travelmode=walking`;
}

/** Ruta a pie con el servicio de OpenStreetMap. Si falla, una línea recta. Devuelve [lng, lat]. */
export async function rutaAPie(origen: Punto, destino: Punto): Promise<{ linea: [number, number][]; metros: number; recta: boolean }> {
  const recta = { linea: [[origen.lng, origen.lat], [destino.lng, destino.lat]] as [number, number][], metros: distanciaMetros(origen, destino), recta: true };
  try {
    const url = `https://routing.openstreetmap.de/routed-foot/route/v1/foot/${origen.lng},${origen.lat};${destino.lng},${destino.lat}?overview=full&geometries=geojson`;
    const r = await fetch(url);
    if (!r.ok) return recta;
    const j = (await r.json()) as { routes?: { distance: number; geometry: { coordinates: [number, number][] } }[] };
    const ruta = j.routes?.[0];
    if (!ruta) return recta;
    return { linea: [...ruta.geometry.coordinates, [destino.lng, destino.lat]], metros: ruta.distance, recta: false };
  } catch {
    return recta;
  }
}
