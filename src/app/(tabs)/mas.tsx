import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Boton } from '../../components/Boton';
import { Pantalla } from '../../components/Pantalla';
import { Texto } from '../../components/Texto';
import { repositorio } from '../../datos';
import { useSesionActiva } from '../../estado/sesion';
import { colores, espacio } from '../../tema';

const accesos: { titulo: string; detalle: string; ruta: Href }[] = [
  { titulo: 'Anuncios', detalle: 'Avisos del evento', ruta: '/anuncios' },
  { titulo: 'Mentores y jueces', detalle: 'Quién puede ayudarte y quién evalúa', ruta: '/mentores' },
  { titulo: 'Auspiciantes', detalle: 'Quién hace posible el evento', ruta: '/auspiciantes' },
  { titulo: 'Mi perfil', detalle: 'Tus datos de la cuenta', ruta: '/perfil' },
  { titulo: 'Privacidad', detalle: 'Qué datos se guardan', ruta: '/privacidad' },
];

export default function Mas() {
  const sesion = useSesionActiva();
  const lista = sesion?.esAdmin ? [...accesos, { titulo: 'Administrar', detalle: 'Contenido y total de cuentas', ruta: '/admin' as Href }] : accesos;
  return (
    <Pantalla titulo="Más" sobretitulo={sesion ? `Hola, ${sesion.perfil.nombre}` : undefined} enPestana>
      {lista.map((a) => (
        <Pressable key={a.titulo} accessibilityRole="button" onPress={() => router.push(a.ruta)} style={({ pressed }) => [estilos.fila, pressed && estilos.presionada]}>
          <View style={estilos.textos}>
            <Texto variante="pieza">{a.titulo}</Texto>
            <Texto variante="nota" color="textoSuave">
              {a.detalle}
            </Texto>
          </View>
          <Texto variante="pieza" color="morado">
            →
          </Texto>
        </Pressable>
      ))}
      <Boton texto="Cerrar sesión" variante="secundario" alPresionar={() => repositorio.salir()} />
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  fila: { flexDirection: 'row', alignItems: 'center', gap: espacio.m, padding: espacio.l, backgroundColor: colores.superficie, borderWidth: 1, borderColor: colores.borde },
  presionada: { backgroundColor: colores.elevada },
  textos: { flex: 1, gap: espacio.xs },
});
