import { EstadoPantalla } from '../components/EstadoPantalla';
import { FichaAliado } from '../components/FichaAliado';
import { Lista } from '../components/Lista';
import { Pantalla } from '../components/Pantalla';
import { Texto } from '../components/Texto';
import { useColeccion } from '../estado/useColeccion';

export default function Auspiciantes() {
  const aliados = useColeccion('aliados');
  return (
    <Pantalla titulo="Auspiciantes" sobretitulo="Quién hace posible el evento" volver>
      <Lista {...aliados} vacio="Todavía no hay auspiciantes publicados.">
        {(lista) => {
          const fichas = lista.filter((a) => a.tipo === 'auspiciante').sort((a, b) => a.nombre.localeCompare(b.nombre));
          if (fichas.length === 0) return <EstadoPantalla tipo="vacio" mensaje="Todavía no hay auspiciantes publicados." />;
          return (
            <>
              {/* S10: sin niveles mientras no se confirmen. */}
              <Texto variante="nota" color="textoSuave">
                Orden alfabético. Los niveles de auspicio están por confirmar.
              </Texto>
              {fichas.map((a) => (
                <FichaAliado key={a.id} aliado={a} />
              ))}
            </>
          );
        }}
      </Lista>
    </Pantalla>
  );
}
