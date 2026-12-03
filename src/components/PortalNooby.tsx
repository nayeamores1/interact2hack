import { useCallback, useEffect } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { colores, medidas, movimiento, radio } from '../tema';

const nooby = require('../../assets/marca/nooby.png');
const proporcion = 1085 / 1039;
const curva = Easing.bezier(...(movimiento.curva as unknown as [number, number, number, number]));

/** Nooby original completo: solo cambia su tamaño, con escala uniforme. */
export function PortalNooby({ ancho = medidas.nooby, repetible = false }: { ancho?: number; repetible?: boolean }) {
  const quieto = useReducedMotion();
  const escala = useSharedValue<number>(quieto ? 1 : movimiento.noobyEscalaInicial);
  const opacidad = useSharedValue<number>(quieto ? 1 : 0);
  const baja = useSharedValue<number>(quieto ? 0 : movimiento.noobyDesplazamiento);

  const entrar = useCallback(() => {
    if (quieto) return;
    const t = movimiento.nooby;
    escala.value = movimiento.noobyEscalaInicial;
    opacidad.value = 0;
    baja.value = movimiento.noobyDesplazamiento;
    opacidad.value = withTiming(1, { duration: t * 0.18 });
    baja.value = withTiming(0, { duration: t * 0.72, easing: curva });
    escala.value = withSequence(
      withTiming(movimiento.noobyEscalaRebote, { duration: t * 0.72, easing: curva }),
      withTiming(1, { duration: t * 0.28, easing: curva }),
    );
  }, [quieto, escala, opacidad, baja]);

  useEffect(entrar, [entrar]);

  const estilo = useAnimatedStyle(() => ({
    opacity: opacidad.value,
    transform: [{ translateY: baja.value }, { scale: escala.value }],
  }));

  const marco = ancho * 1.1;
  const contenido = (
    <View style={[estilos.marco, { width: marco, height: marco }]}>
      <View style={[estilos.aro, { width: marco, height: marco }]} />
      <Animated.View style={estilo}>
        <Image source={nooby} resizeMode="contain" style={{ width: ancho, height: ancho / proporcion }} accessibilityLabel="Nooby, la mascota" />
      </Animated.View>
    </View>
  );

  if (!repetible) return contenido;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Repetir la entrada de Nooby" onPress={entrar}>
      {contenido}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  marco: { alignItems: 'center', justifyContent: 'center' },
  aro: { position: 'absolute', borderRadius: radio.circulo, borderWidth: 1, borderColor: colores.morado, backgroundColor: colores.moradoVelo },
});
