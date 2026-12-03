import { Aparecer } from '../components/Aparecer';
import { Lista } from '../components/Lista';
import { Pantalla } from '../components/Pantalla';
import { TarjetaAnuncio } from '../components/TarjetaAnuncio';
import { useColeccion } from '../estado/useColeccion';
import { ordenarAnuncios } from '../logica/anuncios';

export default function Anuncios() {
  const anuncios = useColeccion('anuncios');
  return (
    <Pantalla titulo="Anuncios" volver>
      <Lista {...anuncios} vacio="Todavía no hay anuncios.">
        {(lista) =>
          ordenarAnuncios(lista).map((a, i) => (
            <Aparecer key={a.id} orden={i}>
              <TarjetaAnuncio anuncio={a} />
            </Aparecer>
          ))
        }
      </Lista>
    </Pantalla>
  );
}
