import { Platform } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { colores, medidas } from '../tema';

export type NombreIcono = 'agenda' | 'retos' | 'mapa' | 'aliados' | 'mas';

interface Props {
  nombre: NombreIcono;
  color?: keyof typeof colores;
  tamano?: number;
}

// Decorativos: el lector de pantalla lee el nombre de la pestaña.
const oculto = Platform.OS === 'web' ? { 'aria-hidden': true } : { accessibilityElementsHidden: true, importantForAccessibility: 'no' as const };

/** Íconos propios de DESIGN.md: trazo recto, puntas cuadradas, sin rellenos. */
export function Icono({ nombre, color = 'texto', tamano = medidas.icono }: Props) {
  const trazo = { stroke: colores[color], strokeWidth: medidas.iconoTrazo, strokeLinecap: 'square' as const, strokeLinejoin: 'miter' as const, fill: 'none' };
  return (
    <Svg width={tamano} height={tamano} viewBox="0 0 24 24" {...oculto}>
      {nombre === 'agenda' && (
        <>
          {/* Calendario: hoja con anillas, cabecera y el día marcado. */}
          <Rect x="3" y="5" width="18" height="16" {...trazo} />
          <Path d="M3 10H21" {...trazo} />
          <Path d="M8 2V7M16 2V7" {...trazo} />
          <Rect x="7" y="14" width="4" height="3" {...trazo} />
        </>
      )}
      {nombre === 'retos' && (
        <>
          {/* Pieza de juego en «L». */}
          <Path d="M4 4H11V11H20V20H4Z" {...trazo} />
          <Path d="M4 11H11V20" {...trazo} />
        </>
      )}
      {nombre === 'mapa' && (
        <>
          {/* Pin sobre el plano. */}
          <Path d="M12 19L6 11.5A7 7 0 1 1 18 11.5Z" {...trazo} />
          <Circle cx="12" cy="8" r="2.5" {...trazo} />
          <Path d="M3 22H21" {...trazo} />
        </>
      )}
      {nombre === 'aliados' && (
        <>
          {/* Dos personas: la de adelante y la de atrás. */}
          <Circle cx="9" cy="8" r="3.5" {...trazo} />
          <Path d="M2 21V18H16V21" {...trazo} />
          <Path d="M15 4.5A3.5 3.5 0 0 1 15 11.5" {...trazo} />
          <Path d="M19 15H22V21" {...trazo} />
        </>
      )}
      {nombre === 'mas' && (
        <>
          <Rect x="3" y="3" width="7" height="7" {...trazo} />
          <Rect x="14" y="3" width="7" height="7" {...trazo} />
          <Rect x="3" y="14" width="7" height="7" {...trazo} />
          <Rect x="14" y="14" width="7" height="7" {...trazo} />
        </>
      )}
    </Svg>
  );
}
