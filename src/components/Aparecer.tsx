import type { ReactNode } from 'react';
import Animated, { Easing, FadeInDown, ReduceMotion } from 'react-native-reanimated';
import { movimiento } from '../tema';

const curva = Easing.bezier(...(movimiento.curva as unknown as [number, number, number, number]));

/** Entrada escalonada. Con «reducir movimiento» aparece sin animación. */
export function Aparecer({ children, orden = 0 }: { children: ReactNode; orden?: number }) {
  return (
    <Animated.View
      entering={FadeInDown.duration(movimiento.entrada)
        .delay(Math.min(orden, 6) * movimiento.escalonado)
        .easing(curva)
        .reduceMotion(ReduceMotion.System)}
    >
      {children}
    </Animated.View>
  );
}
