import { Lista } from '../components/Lista';
import { Pantalla } from '../components/Pantalla';
import { Seccion } from '../components/Seccion';
import { TarjetaAliado } from '../components/TarjetaAliado';
import { Texto } from '../components/Texto';
import { useColeccion } from '../estado/useColeccion';

const grupos = [
  ['auspiciante', 'Auspiciantes'],
  ['mentor', 'Mentores'],
  ['juez', 'Jueces'],
] as const;

export default function Aliados() {
  const aliados = useColeccion('aliados');
  return (
    <Pantalla titulo="Aliados y mentores" volver>
      <Lista {...aliados} vacio="Todavía no hay fichas publicadas.">
        {(lista) =>
          grupos.map(([tipo, titulo]) => {
            const fichas = lista.filter((a) => a.tipo === tipo).sort((a, b) => a.nombre.localeCompare(b.nombre));
            return (
              <Seccion key={tipo} titulo={titulo}>
                {fichas.length === 0 ? <Texto color="textoSuave">Por confirmar.</Texto> : fichas.map((a) => <TarjetaAliado key={a.id} aliado={a} />)}
              </Seccion>
            );
          })
        }
      </Lista>
    </Pantalla>
  );
}
