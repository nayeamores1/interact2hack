import { Tabs } from 'expo-router/js-tabs';
import { BarraPestanas } from '../../components/BarraPestanas';
import { colores } from '../../tema';

export default function Pestanas() {
  return (
    <Tabs tabBar={(props) => <BarraPestanas {...props} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colores.fondo } }}>
      <Tabs.Screen name="index" options={{ title: 'Agenda' }} />
      <Tabs.Screen name="retos" options={{ title: 'Retos' }} />
      <Tabs.Screen name="mapa" options={{ title: 'Mapa' }} />
      <Tabs.Screen name="aliados" options={{ title: 'Aliados' }} />
      <Tabs.Screen name="mas" options={{ title: 'Más' }} />
    </Tabs>
  );
}
