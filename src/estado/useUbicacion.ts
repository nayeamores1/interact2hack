import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import type { Punto } from '../logica/guia';

export type EstadoUbicacion = 'apagada' | 'pidiendo' | 'sin-permiso' | 'lista' | 'error';

/**
 * E10: lee la ubicación solo mientras `activa` es true (al tocar «Cómo llegar»).
 * No la guarda ni la envía: vive en la memoria de esta pantalla.
 */
export function useUbicacion(activa: boolean) {
  const [estado, setEstado] = useState<EstadoUbicacion>('apagada');
  const [punto, setPunto] = useState<Punto>();

  useEffect(() => {
    if (!activa) {
      setEstado('apagada');
      setPunto(undefined);
      return;
    }
    let vigente = true;
    let sub: Location.LocationSubscription | undefined;
    setEstado('pidiendo');
    (async () => {
      try {
        const permiso = await Location.requestForegroundPermissionsAsync();
        if (!vigente) return;
        if (permiso.status !== 'granted') return setEstado('sin-permiso');
        sub = await Location.watchPositionAsync({ accuracy: Location.Accuracy.High, distanceInterval: 5 }, (p) => {
          if (!vigente) return;
          setPunto({ lat: p.coords.latitude, lng: p.coords.longitude });
          setEstado('lista');
        });
        if (!vigente) sub.remove();
      } catch {
        if (vigente) setEstado('error');
      }
    })();
    return () => {
      vigente = false;
      sub?.remove();
    };
  }, [activa]);

  return { estado, punto };
}
