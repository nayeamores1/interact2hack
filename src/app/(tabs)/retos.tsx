import { router } from 'expo-router';
import { Aparecer } from '../../components/Aparecer';
import { Lista } from '../../components/Lista';
import { Pantalla } from '../../components/Pantalla';
import { PiezaReto } from '../../components/PiezaReto';
import { Texto } from '../../components/Texto';
import { useColeccion } from '../../estado/useColeccion';

const orden = ['diseno', 'programacion', 'videojuegos', 'otra'];

export default function Retos() {
  const retos = useColeccion('retos');
  return (
    <Pantalla titulo="Retos" sobretitulo="Tres formas de crear" enPestana>
      <Texto variante="nota" color="textoSuave">
        Categorías de la edición anterior, por confirmar. Los equipos y las entregas se gestionan fuera de la app.
      </Texto>
      <Lista {...retos} vacio="Todavía no hay retos publicados.">
        {(lista) =>
          [...lista]
            .sort((a, b) => orden.indexOf(a.categoria) - orden.indexOf(b.categoria) || a.titulo.localeCompare(b.titulo))
            .map((r, i) => (
              <Aparecer key={r.id} orden={i}>
                <PiezaReto reto={r} alAbrir={() => router.push({ pathname: '/reto/[id]', params: { id: r.id } })} />
              </Aparecer>
            ))
        }
      </Lista>
    </Pantalla>
  );
}
