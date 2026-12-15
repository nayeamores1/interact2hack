import { FichaAliado } from '../components/FichaAliado';
import { Lista } from '../components/Lista';
import { Pantalla } from '../components/Pantalla';
import { Seccion } from '../components/Seccion';
import { Texto } from '../components/Texto';
import { useColeccion } from '../estado/useColeccion';

const grupos = [
  ['mentor', 'Mentores', 'Te ayudan durante el evento.'],
  ['juez', 'Jueces', 'Evalúan los proyectos al cierre.'],
] as const;

export default function Mentores() {
  const aliados = useColeccion('aliados');
  return (
    <Pantalla titulo="Mentores y jueces" sobretitulo="Quién puede ayudarte" volver>
      <Lista {...aliados} vacio="Todavía no hay mentores publicados.">
        {(lista) =>
          grupos.map(([tipo, titulo, nota]) => {
            const fichas = lista.filter((a) => a.tipo === tipo).sort((a, b) => a.nombre.localeCompare(b.nombre));
            return (
              <Seccion key={tipo} titulo={titulo}>
                <Texto variante="nota" color="textoSuave">
                  {nota}
                </Texto>
                {fichas.length === 0 ? <Texto color="textoSuave">Por confirmar.</Texto> : fichas.map((a) => <FichaAliado key={a.id} aliado={a} />)}
              </Seccion>
            );
          })
        }
      </Lista>
    </Pantalla>
  );
}
