import { useState } from 'react';
import { EstadoPantalla } from '../../components/EstadoPantalla';
import { FichaAliado } from '../../components/FichaAliado';
import { Lista } from '../../components/Lista';
import { Pantalla } from '../../components/Pantalla';
import { Selector } from '../../components/Selector';
import { Texto } from '../../components/Texto';
import type { TipoAliado } from '../../datos/tipos';
import { useColeccion } from '../../estado/useColeccion';

const grupos: Record<TipoAliado, { titulo: string; nota: string; vacio: string }> = {
  mentor: { titulo: 'Mentores', nota: 'Te ayudan durante el evento. Toca una ficha para ver cómo te pueden ayudar.', vacio: 'Todavía no hay mentores publicados.' },
  juez: { titulo: 'Jueces', nota: 'Evalúan los proyectos al cierre.', vacio: 'Todavía no hay jueces publicados.' },
  // S10: sin niveles mientras no se confirmen.
  auspiciante: { titulo: 'Auspiciantes', nota: 'Orden alfabético. Los niveles de auspicio están por confirmar.', vacio: 'Todavía no hay auspiciantes publicados.' },
};
const orden: TipoAliado[] = ['mentor', 'juez', 'auspiciante'];

/** E11: mentores, jueces y auspiciantes en una pestaña, con foto o logo de vista previa. */
export default function Aliados() {
  const aliados = useColeccion('aliados');
  const [tipo, setTipo] = useState<TipoAliado>('mentor');
  const cuenta = (t: TipoAliado) => (aliados.datos ?? []).filter((a) => a.tipo === t).length;
  return (
    <Pantalla titulo="Aliados" sobretitulo="Quién te acompaña" enPestana>
      <Selector
        etiqueta="Tipo de aliado"
        opciones={orden.map((t) => ({ valor: t, etiqueta: aliados.datos ? `${grupos[t].titulo} · ${cuenta(t)}` : grupos[t].titulo }))}
        valor={tipo}
        alElegir={(v) => setTipo(v as TipoAliado)}
      />
      <Lista {...aliados} vacio="Todavía no hay aliados publicados.">
        {(lista) => {
          const fichas = lista.filter((a) => a.tipo === tipo).sort((a, b) => a.nombre.localeCompare(b.nombre));
          if (fichas.length === 0) return <EstadoPantalla tipo="vacio" mensaje={grupos[tipo].vacio} />;
          return (
            <>
              <Texto variante="nota" color="textoSuave">
                {grupos[tipo].nota}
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
