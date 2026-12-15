import { Aviso } from '../components/Aviso';
import { Pantalla } from '../components/Pantalla';
import { Seccion } from '../components/Seccion';
import { Texto } from '../components/Texto';

const secciones = [
  ['Qué datos pedimos', 'Nombre y correo. El teléfono es opcional. Si usas Mi ruta, las actividades que guardas. La contraseña la gestiona el servicio de autenticación.'],
  ['Para qué', 'Para darte acceso a la guía y contar cuántas cuentas usan la app.'],
  ['Quién los ve', 'Otras cuentas no ven tu perfil ni tu ruta. El panel de administración solo muestra el total de cuentas. Quien administre el proyecto de Firebase puede acceder a los datos.'],
  ['Ubicación', 'Solo si tocas «Cómo llegar» en el mapa, la app pide tu ubicación para dibujar el camino hasta la sede. Se usa en tu teléfono, no se guarda ni se envía, y se deja de leer al tocar «Dejar de guiar» o salir del mapa.'],
  ['Pendiente', 'La universidad debe definir cuánto se guardan los datos, cómo eliminarlos, el contacto responsable y si habrá exportación.'],
] as const;

export default function Privacidad() {
  return (
    <Pantalla titulo="Privacidad" volver>
      <Aviso texto="Borrador del equipo. Falta la aprobación de la universidad." />
      {secciones.map(([titulo, contenido]) => (
        <Seccion key={titulo} titulo={titulo}>
          <Texto>{contenido}</Texto>
        </Seccion>
      ))}
    </Pantalla>
  );
}
